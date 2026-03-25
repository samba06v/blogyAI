import Bull from 'bull';

const redisConfig = { host: process.env.REDIS_HOST || 'localhost', port: 6379 };

const createQueue = (name: string) => {
  try {
    return new Bull(name, { redis: redisConfig });
  } catch (error) {
    console.warn(`⚠️ Could not connect to Redis for queue "${name}". Running in mock mode.`);
    return {
      add: async (data: any) => console.log(`[MOCK QUEUE ${name}] Adding job:`, data),
      process: (cb: any) => console.log(`[MOCK QUEUE ${name}] Registering processor`),
    } as any;
  }
};

export const blogGenerationQueue = createQueue('blog-generation');
export const seoAnalysisQueue = createQueue('seo-analysis');
export const publishingQueue = createQueue('publishing');

blogGenerationQueue.process(async (job: any) => { console.log('Processing blog generation...'); return { success: true }; });
seoAnalysisQueue.process(async (job: any) => { console.log('Analyzing SEO...'); return { success: true }; });
publishingQueue.process(async (job: any) => { console.log('Publishing...'); return { success: true }; });
