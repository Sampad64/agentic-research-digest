import { z } from 'zod';

export const config = {
  name: 'FetchArticles',
  type: 'event',
  description: 'Fetches articles for a topic',

  // REQUIRED by Motia
  subscribes: ['run-digest'],
  emits: ['articles-fetched'],
  flows: ['research-digest-flow'],

  input: z.object({
    topic: z.string()
  })
};

export const handler = async (input, { logger, emit }) => {
  logger.info('Fetching articles', { topic: input.topic });

  const articles = [
    {
      title: 'AI breakthrough',
      content: 'Researchers released a new AI model.'
    }
  ];

  await emit({
    topic: 'articles-fetched',
    data: { articles }
  });
};
