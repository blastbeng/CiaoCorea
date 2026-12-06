import { beforeEach, describe, expect, it } from 'vitest';
import type { HanjaResponse } from '@ciaocorea/shared';
import { createStore, type Store } from '../store';

let store: Store;

beforeEach(async () => {
  store = await createStore({ storage: 'memory' });
  await store.bootstrap();
});

describe('radici delle parole', () => {
  it('manda le famiglie con i loro caratteri e le parole', async () => {
    const body = await store.call<HanjaResponse>('GET', '/api/hanja');

    expect(body.roots.length).toBeGreaterThanOrEqual(8);
    expect(body.totalWords).toBeGreaterThan(20);
    for (const root of body.roots) {
      expect(Array.from(root.sound)).toHaveLength(1);
      expect(Array.from(root.hanja)).toHaveLength(1);
      expect(root.words.length).toBeGreaterThanOrEqual(3);
      for (const word of root.words) {
        expect(word.hanja).toHaveLength(Array.from(word.ko).length);
        expect(word.rr.length).toBeGreaterThan(0);
      }
    }
  });

  it('chi non ha una sessione non riceve il contenuto', async () => {
    const anonymous = await createStore({ storage: 'memory' });
    await expect(anonymous.call('GET', '/api/hanja')).rejects.toThrow(/sessione|401/i);
  });
});
