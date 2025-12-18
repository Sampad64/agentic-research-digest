import { z } from 'zod';

export const config = {
  name: 'SkipDigest',
  type: 'event',
  description: 'Handles skipped digest',

  subscribes: ['skip-digest'],
  emits: [],
  flows: ['research-digest-flow'],

  input: z.object({
    reason: z.string().optional()
  })
};

export const handler = async (input, { logger }) => {
  logger.info('Digest skipped by agent', input);
};