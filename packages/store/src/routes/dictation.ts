import type { DictationItem, DictationResponse } from '@ciaocorea/shared';
import type { Ctx } from '../http/context';
import type { FastifyInstance } from '../http/types';
import { requireAuth, type AuthedRequest } from '../auth/guard';
import { courseLessons, getCourses } from '@ciaocorea/curriculum';
import { getProgress } from '../repo/progress';

/** Un dettato è una manciata di frasi: si fa in piedi, senza stancarsi. */
const DICTATION_SIZE = 8;

/** Le sillabe coreane di una frase: dicono la lunghezza senza mostrarla. */
function hangulCount(text: string): number {
  let total = 0;
  for (const char of text) {
    if (/\p{Script=Hangul}/u.test(char)) total += 1;
  }
  return total;
}

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export interface DictationPool {
  items: DictationItem[];
  lessons: number;
}

/**
 * Le frasi che si possono dettare: quelle delle lezioni già chiuse, passate o
 * saltate. Il dettato non anticipa mai un contenuto che lo studente non ha
 * ancora visto: pesca dai `listen_type` che ha già affrontato, dove la frase
 * esisteva già e ora torna senza il testo davanti.
 *
 * Le frasi ripetute in lezioni diverse restano una volta sola: riscrivere due
 * volte la stessa frase non insegna niente di nuovo.
 */
export function dictationPool(ctx: Ctx, userId: string): DictationPool {
  const items: DictationItem[] = [];
  const seen = new Set<string>();
  let lessons = 0;

  for (const course of getCourses()) {
    const states = new Map(
      getProgress(ctx.db, userId, course.slug).map((row) => [row.lesson_id, row.state]),
    );

    for (const lesson of courseLessons(course)) {
      const state = states.get(lesson.id);
      if (state !== 'passed' && state !== 'skipped') continue;

      let used = false;
      for (const exercise of lesson.exercises) {
        if (exercise.type !== 'listen_type') continue;
        const answer = exercise.answer.trim();
        const key = answer.replace(/\s+/g, ' ');
        if (key === '' || seen.has(key)) continue;
        seen.add(key);
        used = true;

        items.push({
          id: `${lesson.id}:${exercise.id}`,
          speak: exercise.speak.trim(),
          answer,
          syllables: hangulCount(answer),
          course: { slug: course.slug, title: course.title, level: course.level },
          lesson: { id: lesson.id, title: lesson.title },
        });
      }
      if (used) lessons += 1;
    }
  }

  return { items, lessons };
}

export function registerDictationRoutes(app: FastifyInstance, ctx: Ctx): void {
  app.get('/api/dictation', { preHandler: requireAuth(ctx) }, async (request, reply) => {
    const { user } = request as AuthedRequest;
    const pool = dictationPool(ctx, user.id);

    const body: DictationResponse = {
      items: shuffle(pool.items).slice(0, DICTATION_SIZE),
      available: pool.items.length,
      lessons: pool.lessons,
    };
    return reply.send(body);
  });
}
