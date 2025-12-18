import { z } from 'zod';

export const config = {
  name: 'RunDigestAPI',
  type: 'api',
  path: '/run-digest',
  method: 'POST',
  description: 'Triggers research digest workflow',

  emits: ['run-digest'],
  flows: ['research-digest-flow'],

  responseSchema: {
    200: z.object({
      status: z.string()
    })
  }
};

export const handler = async (input, { emit, logger }) => {
  logger.info('Run digest API called', input);

  await emit({
    topic: 'run-digest',
    data: {
      topic: input.body.topic   // ✅ extract only what you need
    }
  });
  
  return {
    status: 200,
    body: { status: 'digest started' }
  };
};
