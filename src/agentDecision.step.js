import { z } from 'zod';

export const config = {
  name: 'AgentDecision',
  type: 'event',
  description: 'AI agent decides whether to generate digest',

  subscribes: ['articles-fetched'],
  emits: ['generate-digest', 'skip-digest'],
  flows: ['research-digest-flow'],

  input: z.object({
    articles: z.array(
      z.object({
        title: z.string(),
        content: z.string()
      })
    )
  })
};

export const handler = async (input, { logger }) => {
  logger.info('Agent deciding what to do', {
    articleCount: input.articles.length
  });

  if (input.articles.length === 0) {
    return {
      emit: {
        topic: 'skip-digest',
        data: { reason: 'No articles today' }
      }
    };
  }

  return {
    emit: {
      topic: 'generate-digest',
      data: {
        articles: input.articles.slice(0, 3),
        style: 'short'
      }
    }
  };
};
