import type { HanjaResponse } from '@ciaocorea/shared';
import { countHanja, getHanja } from '@ciaocorea/curriculum';
import type { Ctx } from '../http/context';
import type { FastifyInstance } from '../http/types';
import { requireAuth } from '../auth/guard';

/**
 * Le radici delle parole: le famiglie di hanja che il corso insegna. Non
 * dipendono dallo studente e non hanno stato — sono materiale di consultazione,
 * come il dizionario. Viaggiano da qui perché il curricolo vive nello store:
 * la pagina non deve importare il contenuto per conto suo.
 */
export function hanjaPayload(): HanjaResponse {
  const { roots, traps } = getHanja();
  return { roots, traps, totalWords: countHanja() };
}

export function registerHanjaRoutes(app: FastifyInstance, ctx: Ctx): void {
  app.get('/api/hanja', { preHandler: requireAuth(ctx) }, async (_request, reply) =>
    reply.send(hanjaPayload()),
  );
}
