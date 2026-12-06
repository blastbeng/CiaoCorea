import { describe, expect, it } from 'vitest';
import { courseLessons, getCourse, getHanja, getVocabulary } from './index';

/**
 * Le radici sono un secondo modo di raccontare lo stesso lessico: se la pagina
 * dicesse «전화 = telefono» e la lezione «전화 = chiamata», lo studente
 * avrebbe due verità. Qui si tiene insieme il dato: le famiglie devono
 * contenere parole del corso, con la stessa romanizzazione del dizionario, e
 * ogni sillaba deve essere quella del suo carattere.
 */
describe('radici delle parole', () => {
  const { roots, traps } = getHanja();

  it('ogni radice ha la sua sillaba dentro ogni parola, con il carattere giusto', () => {
    for (const root of roots) {
      for (const word of root.words) {
        const syllables = Array.from(word.ko);
        const hanja = Array.from(word.hanja);
        expect(hanja.length, word.ko).toBe(syllables.length);

        const holds = syllables.some(
          (syllable, index) => syllable === root.sound && hanja[index] === root.hanja,
        );
        expect(holds, `${word.ko} non contiene ${root.sound} (${root.hanja})`).toBe(true);
      }
    }
  });

  it('un carattere si legge sempre allo stesso modo in tutto il file', () => {
    const readings = new Map<string, string>();
    for (const word of [
      ...roots.flatMap((root) => root.words),
      ...traps.flatMap((trap) => trap.words),
    ]) {
      Array.from(word.hanja).forEach((character, index) => {
        const syllable = Array.from(word.ko)[index]!;
        const previous = readings.get(character);
        if (previous) expect(syllable, `${character} in ${word.ko}`).toBe(previous);
        readings.set(character, syllable);
      });
    }
  });

  it('ogni parola delle famiglie è insegnata nel corso delle radici, con la stessa romanizzazione', () => {
    const course = getCourse('hanja');
    expect(course).toBeDefined();
    const taught = new Map(
      courseLessons(course!)
        .flatMap((lesson) => lesson.vocab)
        .map((item) => [item.ko, item.rr]),
    );
    const dictionary = new Map(getVocabulary().map((entry) => [entry.ko, entry.rr]));

    for (const word of [...roots.flatMap((root) => root.words), ...traps.flatMap((trap) => trap.words)]) {
      expect(taught.has(word.ko), `${word.ko} non è nel corso`).toBe(true);
      expect(taught.get(word.ko), `romanizzazione di ${word.ko}`).toBe(word.rr);
      expect(dictionary.get(word.ko), `dizionario: ${word.ko}`).toBe(word.rr);
    }
  });

  it('ogni parola di una famiglia ha il significato che insegna la lezione', () => {
    const taught = new Map<string, string[]>();
    for (const lesson of courseLessons(getCourse('hanja')!)) {
      for (const item of lesson.vocab) {
        taught.set(item.ko, [...(taught.get(item.ko) ?? []), item.it]);
      }
    }

    for (const root of roots) {
      for (const word of root.words) {
        expect(taught.get(word.ko), `${word.ko} non è nel corso`).toContain(word.it);
      }
    }
  });

  it('le trappole mostrano due caratteri diversi dietro la stessa sillaba', () => {
    expect(traps.length).toBeGreaterThan(0);
    for (const trap of traps) {
      expect(trap.words.length).toBeGreaterThanOrEqual(2);
      const pairs = trap.words.map((word) => {
        const syllables = Array.from(word.ko);
        const hanja = Array.from(word.hanja);
        const index = syllables.indexOf(trap.sound);
        expect(index, `${word.ko} non contiene ${trap.sound}`).toBeGreaterThanOrEqual(0);
        return hanja[index];
      });
      expect(new Set(pairs).size).toBeGreaterThan(1);
    }
  });

  it('le famiglie sono abbastanza da riempire una scelta multipla', () => {
    expect(roots.length).toBeGreaterThanOrEqual(8);
    expect(new Set(roots.map((root) => root.sound)).size).toBe(roots.length);
    expect(new Set(roots.map((root) => root.hanja)).size).toBe(roots.length);
  });
});
