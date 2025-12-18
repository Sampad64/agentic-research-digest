export const config = {
    type: 'cron',
    name: 'DailyDigestCron',
    description: 'Daily scheduled trigger for research digest',
  
    // ⏰ Every day at 9 AM
    cron: '0 9 * * *',
  
    emits: ['run-digest'],
    flows: ['research-digest-flow']
  };
  
  export const handler = async ({ emit, logger }) => {
    if (logger) {
      logger.info('⏰ Daily digest cron triggered');
    }
  
    await emit({
      topic: 'run-digest',
      data: {
        topic: 'AI'
      }
    });
  };
  