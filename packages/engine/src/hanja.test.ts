import { describe, expect, it } from 'vitest';
import type { HanjaRoot } from '@ciaocorea/shared';
import { buildHanjaQuiz } from './hanja';

function root(id: string, hanja: string, sound: string, meaning: string): HanjaRoot {
  return {
    id,
    hanja,
    sound,
    meaning,
    words: [
      { ko: `${sound}가`, hanja: `${hanja}家`, rr: `${id}ga`, it: `${meaning} (casa)` },
      { ko: `${sound}인`, hanja: `${hanja}人`, rr: `${id}in`, it: `${meaning} (persona)` },
      { ko: `${sound}말`, hanja: `${hanja}末`, rr: `${id}mal`, it: `${meaning} (fine)` },
    ],
  };
}

const ROOTS: HanjaRoot[] = [
  root('hak', '學', '학', 'studiare'),
  root('guk', '國', '국', 'paese'),
  root('in', '人', '인', 'persona'),
  root('su', '水', '수', 'acqua'),
  root('si', '時', '시', 'tempo'),
  root('jeon', '電', '전', 'elettricità'),
];

describe('buildHanjaQuiz', () => {
  it('costruisce il numero di domande richiesto, quattro opzioni distinte e la risposta fra loro', () => {
    const questions = buildHanjaQuiz(ROOTS, { count: 9, seed: 'oggi' });
    expect(questions).toHaveLength(9);
    for (const question of questions) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.options).toContain(question.answer);
      expect(question.explain.length).toBeGreaterThan(10);
    }
  });

  it('è deterministica: stesso seme, stesse domande; seme diverso, altra partita', () => {
    const first = buildHanjaQuiz(ROOTS, { count: 8, seed: 'a' });
    const again = buildHanjaQuiz(ROOTS, { count: 8, seed: 'a' });
    expect(again).toEqual(first);

    const other = buildHanjaQuiz(ROOTS, { count: 8, seed: 'b' });
    expect(other.map((question) => question.answer).join('|')).not.toBe(
      first.map((question) => question.answer).join('|'),
    );
  });

  it('alterna i tre tipi di domanda', () => {
    const kinds = buildHanjaQuiz(ROOTS, { count: 6, seed: 'x' }).map((question) => question.kind);
    expect(kinds).toEqual(['meaning', 'hanja', 'word', 'meaning', 'hanja', 'word']);
  });

  it('la parola giusta contiene davvero la radice chiesta', () => {
    const questions = buildHanjaQuiz(ROOTS, { count: 12, seed: 'parole', kinds: ['word'] });
    expect(questions.length).toBeGreaterThan(0);

    for (const question of questions) {
      const sound = /radice (\S+) \(/.exec(question.prompt)?.[1];
      const family = ROOTS.find((candidate) => candidate.sound === sound);
      expect(family).toBeDefined();
      const word = family!.words.find((candidate) => candidate.ko === question.answer);
      expect(word).toBeDefined();
      expect(word!.hanja).toContain(family!.hanja);
    }
  });

  it('la domanda sul carattere chiede il carattere della sillaba, e il significato è quello della radice', () => {
    for (const question of buildHanjaQuiz(ROOTS, { count: 12, seed: 'tipi' })) {
      if (question.kind === 'hanja') {
        const family = ROOTS.find((candidate) => question.prompt.includes(candidate.sound));
        expect(family?.hanja).toBe(question.answer);
      }
      if (question.kind === 'meaning') {
        const family = ROOTS.find((candidate) => question.prompt.includes(candidate.hanja));
        expect(family?.meaning).toBe(question.answer);
      }
    }
  });

  it('con meno di quattro famiglie non inventa una scelta multipla', () => {
    expect(buildHanjaQuiz(ROOTS.slice(0, 3), { count: 5 })).toEqual([]);
    expect(buildHanjaQuiz([], { count: 5 })).toEqual([]);
  });
});
