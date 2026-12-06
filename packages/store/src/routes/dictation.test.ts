import { beforeEach, describe, expect, it } from 'vitest';
import { findLesson, getCourse } from '@ciaocorea/curriculum';
import { sampleResponse } from '@ciaocorea/engine';
import type { DictationResponse, Lesson } from '@ciaocorea/shared';
import { createStore, type Store } from '../store';

let store: Store;

beforeEach(async () => {
  store = await createStore({ storage: 'memory' });
  await store.bootstrap();
});

const COURSE = 'legami';
const LESSON = 'leg-01';

function lessonOrThrow(slug: string, lessonId: string): Lesson {
  const course = getCourse(slug);
  const lesson = course ? findLesson(course, lessonId) : undefined;
  expect(lesson, `lezione ${lessonId}`).toBeDefined();
  if (!lesson) throw new Error(`lezione ${lessonId} assente`);
  return lesson;
}

async function closeLesson(slug: string, lessonId: string): Promise<void> {
  const lesson = lessonOrThrow(slug, lessonId);
  await store.call('POST', `/api/courses/${slug}/lessons/${lessonId}/attempts`, {
    mode: 'lesson',
    answers: lesson.exercises.map((exercise) => ({
      exerciseId: exercise.id,
      response: sampleResponse(exercise),
    })),
    durationMs: 30_000,
  });
}

async function dictation(): Promise<DictationResponse> {
  return store.call<DictationResponse>('GET', '/api/dictation');
}

describe('dettato', () => {
  it('senza lezioni chiuse non ha frasi da dettare', async () => {
    const body = await dictation();
    expect(body.items).toHaveLength(0);
    expect(body.available).toBe(0);
    expect(body.lessons).toBe(0);
  });

  it('pesca le frasi delle lezioni chiuse, senza il testo della lezione', async () => {
    await closeLesson(COURSE, LESSON);
    const body = await dictation();

    expect(body.items.length).toBeGreaterThan(0);
    expect(body.items.length).toBeLessThanOrEqual(8);
    expect(body.available).toBeGreaterThanOrEqual(body.items.length);
    expect(body.lessons).toBe(1);

    const lesson = lessonOrThrow(COURSE, LESSON);
    const sentences = new Set(
      lesson.exercises
        .filter((exercise) => exercise.type === 'listen_type')
        .map((exercise) => exercise.answer),
    );

    for (const item of body.items) {
      expect(sentences.has(item.answer), item.answer).toBe(true);
      expect(item.speak.length).toBeGreaterThan(0);
      expect(item.syllables).toBeGreaterThan(0);
      expect(item.course.slug).toBe(COURSE);
      expect(item.lesson.id).toBe(LESSON);
    }
  });

  it('non manda due volte la stessa frase', async () => {
    await closeLesson(COURSE, LESSON);
    const body = await dictation();
    const answers = body.items.map((item) => item.answer);
    expect(new Set(answers).size).toBe(answers.length);
  });

  it('chi non ha una sessione non riceve le frasi', async () => {
    const anonymous = await createStore({ storage: 'memory' });
    await expect(anonymous.call('GET', '/api/dictation')).rejects.toThrow(/sessione|401/i);
  });
});
