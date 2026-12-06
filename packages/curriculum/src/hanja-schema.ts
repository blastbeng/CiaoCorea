import { z } from 'zod';
import type { HanjaRoot, HanjaTrap } from '@ciaocorea/shared';
import type { CurriculumProblem } from './schema';

/**
 * Le radici delle parole (한자어) sono contenuto come i corsi, e come i corsi
 * hanno un contratto. Ma qui c'è una cosa che si può verificare in modo
 * meccanico e che nessuno dovrebbe sbagliare: ogni sillaba di una parola
 * corrisponde a un carattere, uno per posizione. Se scrivo 학교 ↔ 學校 va
 * bene; se scrivo 학교 ↔ 學生 il controllo se ne accorge, perché 學 non si
 * legge 교.
 *
 * La seconda regola è che un carattere si legge sempre allo stesso modo in
 * tutto il file: 校 è 교 ovunque, 學 è 학 ovunque. Una sillaba può invece
 * venire da caratteri diversi (수 di 수영 è 水, 수 di 수학 è 數): è proprio
 * quello che le «trappole» raccontano.
 */

const wordSchema = z.object({
  ko: z.string().regex(/^[가-힣]+$/u, 'la parola deve essere in Hangul, senza spazi'),
  hanja: z.string().min(1),
  rr: z.string().min(1),
  it: z.string().min(2),
});

const rootSchema = z.object({
  id: z.string().min(2).regex(/^[a-z0-9-]+$/, 'id radice: solo minuscole, cifre e trattini'),
  hanja: z.string().min(1),
  sound: z.string().regex(/^[가-힣]$/u, 'il suono è una sola sillaba Hangul'),
  meaning: z.string().min(3),
  note: z.string().min(10).optional(),
  words: z.array(wordSchema).min(3).max(12),
});

const trapSchema = z.object({
  sound: z.string().regex(/^[가-힣]$/u, 'il suono della trappola è una sola sillaba Hangul'),
  note: z.string().min(10),
  words: z.array(wordSchema).min(2).max(6),
});

const rootsSchema = z.object({
  version: z.number().int().min(1),
  roots: z.array(rootSchema).min(3),
  traps: z.array(trapSchema).max(12).optional(),
});

/** Un carattere cinese, scritto come un solo code point. */
const ONE_HANJA = /^\p{Script=Han}$/u;

interface Mapping {
  where: string;
  syllable: string;
}

/**
 * Tutti i controlli che zod non sa esprimere: la corrispondenza sillaba↔hanja,
 * la sua coerenza in tutto il file, gli identificativi unici.
 */
export function validateHanja(raw: unknown, source: string): CurriculumProblem[] {
  const parsed = rootsSchema.safeParse(raw);
  if (!parsed.success) {
    return parsed.error.issues.map((issue) => ({
      where: `${source}:${issue.path.join('.') || '(radice)'}`,
      message: issue.message,
    }));
  }

  const problems: CurriculumProblem[] = [];
  const roots = parsed.data.roots as HanjaRoot[];
  const traps = (parsed.data.traps ?? []) as HanjaTrap[];
  const ids = new Set<string>();
  const sounds = new Set<string>();
  const characters = new Set<string>();
  const wordSet = new Set<string>();
  /** Ogni carattere deve leggersi sempre con la stessa sillaba. */
  const readings = new Map<string, Mapping>();

  const checkWord = (word: z.infer<typeof wordSchema>, where: string, root?: HanjaRoot) => {
    const syllables = Array.from(word.ko);
    const chars = Array.from(word.hanja);

    if (chars.length !== syllables.length) {
      problems.push({
        where,
        message: `«${word.ko}» (${syllables.length} sillabe) ha ${chars.length} hanja in «${word.hanja}»: ne serve uno per sillaba`,
      });
      return;
    }

    let holdsRoot = !root;
    chars.forEach((char, index) => {
      if (!ONE_HANJA.test(char)) {
        problems.push({ where, message: `«${char}» non è un carattere cinese` });
        return;
      }
      const syllable = syllables[index]!;
      const seen = readings.get(char);
      if (seen && seen.syllable !== syllable) {
        problems.push({
          where,
          message: `«${char}» è letto «${seen.syllable}» in ${seen.where} e «${syllable}» qui: un carattere ha una lettura sola`,
        });
      } else if (!seen) {
        readings.set(char, { where, syllable });
      }
      if (root && syllable === root.sound && char === root.hanja) holdsRoot = true;
    });

    if (root && !holdsRoot) {
      problems.push({
        where,
        message: `«${word.ko}» non contiene ${root.sound} (${root.hanja}): la parola non appartiene a questa radice`,
      });
    }
  };

  for (const root of roots) {
    if (ids.has(root.id)) {
      problems.push({ where: `${source}:${root.id}`, message: 'id radice duplicato' });
    }
    ids.add(root.id);

    if (!ONE_HANJA.test(root.hanja)) {
      problems.push({ where: `${source}:${root.id}.hanja`, message: `«${root.hanja}» non è un carattere cinese` });
    }

    if (sounds.has(root.sound)) {
      problems.push({
        where: `${source}:${root.id}`,
        message: `due radici con lo stesso suono «${root.sound}»: la seconda va raccontata come trappola`,
      });
    }
    sounds.add(root.sound);

    if (characters.has(root.hanja)) {
      problems.push({
        where: `${source}:${root.id}`,
        message: `il carattere ${root.hanja} è già la radice di un'altra famiglia`,
      });
    }
    characters.add(root.hanja);

    root.words.forEach((word, index) => {
      const where = `${source}:${root.id}.words[${index}]`;
      if (wordSet.has(word.ko)) {
        problems.push({ where, message: `«${word.ko}» compare in due famiglie` });
      }
      wordSet.add(word.ko);
      checkWord(word, where, root);
    });
  }

  for (const [index, trap] of traps.entries()) {
    const where = `${source}:traps[${index}]`;
    trap.words.forEach((word, wordIndex) => checkWord(word, `${where}.words[${wordIndex}]`));
  }

  return problems;
}

/**
 * Quante parole distinte compaiono nelle famiglie: è il numero che la pagina
 * mostra in testa, e serve anche ai test per accorgersi se il file si svuota.
 */
export function countHanjaWords(roots: HanjaRoot[], traps: HanjaTrap[]): number {
  const seen = new Set<string>();
  for (const root of roots) for (const word of root.words) seen.add(word.ko);
  for (const trap of traps) for (const word of trap.words) seen.add(word.ko);
  return seen.size;
}
