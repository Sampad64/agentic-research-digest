import { z } from 'zod';

export const config = {
  name: 'StoreDigest',
  type: 'event',
  description: 'Stores digest in state',

  subscribes: ['digest-ready'],
  emits: [],
  flows: ['research-digest-flow'],

  input: z.object({
    digest: z.string()
  })
};

export const handler = async (input, { state, logger }) => {
  const id = Date.now().toString();

  await state.set('digests', id, {
    digest: input.digest,
    createdAt: new Date().toISOString()
  });

  logger.info('Digest stored in state', { id });
};
