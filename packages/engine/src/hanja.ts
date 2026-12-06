import type { HanjaRoot, HanjaWord } from '@ciaocorea/shared';

/**
 * Il gioco delle radici: tre domande diverse sulla stessa idea.
 *
 * Non è un esame e non tocca il progresso — è il modo di far vedere subito se
 * una famiglia è entrata. Le domande si costruiscono dalle stesse famiglie
 * che la pagina mostra, con i distrattori presi dalle altre radici: la
 * risposta è sempre nel dato, mai inventata, e la spiegazione dice perché.
 */

export type HanjaQuestionKind = 'meaning' | 'hanja' | 'word';

export interface HanjaQuestion {
  kind: HanjaQuestionKind;
  prompt: string;
  options: string[];
  answer: string;
  explain: string;
}

export interface HanjaQuizOptions {
  /** Quante domande in tutto. */
  count?: number;
  /** Stesso seme, stesse domande: così la pagina può ripetere la partita. */
  seed?: string;
  /** I tipi ammessi: di default tutti e tre. */
  kinds?: HanjaQuestionKind[];
}

const DEFAULT_KINDS: HanjaQuestionKind[] = ['meaning', 'hanja', 'word'];
const OPTIONS = 4;

/** FNV-1a a 32 bit: ordina in modo stabile senza dipendenze. */
function hash(value: string): number {
  let result = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 0x01000193) >>> 0;
  }
  return result;
}

function byHash<T>(items: readonly T[], seed: string, key: (item: T) => string): T[] {
  return [...items].sort((left, right) => {
    const difference = hash(`${seed}:${key(left)}`) - hash(`${seed}:${key(right)}`);
    if (difference !== 0) return difference;
    return key(left).localeCompare(key(right));
  });
}

function unique(values: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const value of values) {
    if (seen.has(value)) continue;
    seen.add(value);
    result.push(value);
  }
  return result;
}

function breakdown(root: HanjaRoot, word: HanjaWord): string {
  return `${word.ko} = ${word.hanja}: ${root.sound} ${root.hanja} «${root.meaning}» + il resto`;
}

/**
 * Le domande, in ordine stabile per seme. Tante quante se ne chiedono, purché
 * le radici bastino a riempire le opzioni: con meno di quattro famiglie una
 * scelta multipla non ha senso, e la funzione restituisce quello che può.
 */
export function buildHanjaQuiz(
  roots: readonly HanjaRoot[],
  options: HanjaQuizOptions = {},
): HanjaQuestion[] {
  const count = Math.max(1, options.count ?? 10);
  const seed = options.seed ?? '';
  const kinds = options.kinds?.length ? options.kinds : DEFAULT_KINDS;
  if (roots.length < OPTIONS) return [];

  const ordered = byHash(roots, seed, (root) => root.id);
  const questions: HanjaQuestion[] = [];

  for (let index = 0; index < count; index += 1) {
    const root = ordered[index % ordered.length]!;
    const kind = kinds[index % kinds.length]!;
    const others = ordered.filter((candidate) => candidate.id !== root.id);
    const question = buildQuestion(kind, root, others, seed, index);
    if (question) questions.push(question);
  }

  return questions;
}

function buildQuestion(
  kind: HanjaQuestionKind,
  root: HanjaRoot,
  others: HanjaRoot[],
  seed: string,
  index: number,
): HanjaQuestion | null {
  const seedForQuestion = `${seed}:${index}`;

  if (kind === 'meaning') {
    const answer = root.meaning;
    const distractors = unique(others.map((other) => other.meaning).filter((value) => value !== answer));
    if (distractors.length < OPTIONS - 1) return null;
    const options = byHash(distractors, seedForQuestion, (value) => value).slice(0, OPTIONS - 1);
    return {
      kind,
      prompt: `${root.sound} (${root.hanja}): che cosa porta questa radice?`,
      options: byHash([answer, ...options], seedForQuestion, (value) => value),
      answer,
      explain: `${root.hanja} si legge «${root.sound}» e vale «${root.meaning}». ${root.note ?? ''}`.trim(),
    };
  }

  if (kind === 'hanja') {
    const answer = root.hanja;
    const distractors = unique(others.map((other) => other.hanja).filter((value) => value !== answer));
    if (distractors.length < OPTIONS - 1) return null;
    const options = byHash(distractors, seedForQuestion, (value) => value).slice(0, OPTIONS - 1);
    return {
      kind,
      prompt: `Quale carattere si legge «${root.sound}»?`,
      options: byHash([answer, ...options], seedForQuestion, (value) => value),
      answer,
      explain: `${root.hanja} è «${root.sound}»: ${root.meaning}.`,
    };
  }

  // kind === 'word': una parola della famiglia contro parole delle altre.
  const own = byHash(root.words, seedForQuestion, (word) => word.ko)[0];
  if (!own) return null;

  const foreign = others.flatMap((other) =>
    other.words.filter((word) => !Array.from(word.hanja).includes(root.hanja)),
  );
  const distractors = unique(foreign.map((word) => word.ko).filter((value) => value !== own.ko));
  if (distractors.length < OPTIONS - 1) return null;

  return {
    kind,
    prompt: `Quale di queste parole contiene la radice ${root.sound} (${root.hanja}), «${root.meaning}»?`,
    options: byHash(
      [own.ko, ...byHash(distractors, seedForQuestion, (value) => value).slice(0, OPTIONS - 1)],
      seedForQuestion,
      (value) => value,
    ),
    answer: own.ko,
    explain: breakdown(root, own),
  };
}
