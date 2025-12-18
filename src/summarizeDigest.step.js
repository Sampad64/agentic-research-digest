import { z } from 'zod';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const config = {
  name: 'SummarizeDigest',
  type: 'event',
  description: 'Summarizes articles into a digest',

  subscribes: ['generate-digest'],
  emits: ['digest-ready'],
  flows: ['research-digest-flow'],

  input: z.object({
    articles: z.array(
      z.object({
        title: z.string(),
        content: z.string()
      })
    ),
    style: z.string()
  })
};

export const handler = async (input, { logger, emit }) => {
  logger.info('Summarizing digest');

  const content = input.articles
    .map(a => `${a.title}: ${a.content}`)
    .join('\n');

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'user',
        content: `Summarize the following articles into a ${input.style} daily digest:\n${content}`
      }
    ]
  });

  await emit({
    topic: 'digest-ready',
    data: {
      digest: response.choices[0].message.content
    }
  });
};
