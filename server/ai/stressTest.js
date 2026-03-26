/**
 * Stress Test Queue Manager
 * Simulates high-frequency keyword processing with an array-based queue
 * Demonstrates scalability and queue management of the AI pipeline
 */

const { runFullPipeline } = require('./pipeline');

class StressTestQueue {
  constructor() {
    this.queue = [];
    this.results = [];
    this.running = false;
    this.concurrency = 3; // process 3 at a time
    this.activeCount = 0;
    this.totalProcessed = 0;
    this.totalFailed = 0;
    this.startTime = null;
    this.endTime = null;
    this.status = 'idle'; // idle | running | completed
  }

  /**
   * Start a stress test with an array of keywords
   */
  start(keywords) {
    if (this.running) {
      return { error: 'Stress test already running' };
    }

    this.queue = keywords.map((kw, index) => ({
      id: index + 1,
      keyword: kw,
      status: 'queued',  // queued | processing | completed | failed
      startedAt: null,
      completedAt: null,
      duration: null,
      wordCount: null,
      seoScore: null,
      error: null
    }));

    this.results = [];
    this.totalProcessed = 0;
    this.totalFailed = 0;
    this.running = true;
    this.status = 'running';
    this.startTime = Date.now();
    this.endTime = null;

    // Begin processing
    this._processQueue();

    return {
      message: `Stress test started with ${keywords.length} keywords`,
      totalKeywords: keywords.length,
      concurrency: this.concurrency
    };
  }

  /**
   * Process queue with concurrency limit
   */
  async _processQueue() {
    const processNext = async () => {
      // Find next queued item
      const item = this.queue.find(q => q.status === 'queued');
      if (!item) return;

      item.status = 'processing';
      item.startedAt = Date.now();
      this.activeCount++;

      try {
        const result = await runFullPipeline({
          primaryKeyword: item.keyword,
          targetAudience: 'startup',
          blogIntent: 'informational',
          tone: 'professional',
          targetCountry: 'India',
          wordCount: 800 // shorter for stress test
        });

        item.status = 'completed';
        item.completedAt = Date.now();
        item.duration = item.completedAt - item.startedAt;
        item.wordCount = result.wordCount;
        item.seoScore = result.seoData?.analysis?.seo_score || 0;
        this.totalProcessed++;

        this.results.push({
          id: item.id,
          keyword: item.keyword,
          title: result.title,
          wordCount: result.wordCount,
          seoScore: item.seoScore,
          duration: item.duration
        });

      } catch (err) {
        item.status = 'failed';
        item.completedAt = Date.now();
        item.duration = item.completedAt - item.startedAt;
        item.error = err.message;
        this.totalFailed++;
      }

      this.activeCount--;

      // Process next if more in queue
      if (this.queue.some(q => q.status === 'queued')) {
        processNext();
      } else if (this.activeCount === 0) {
        // All done
        this.running = false;
        this.status = 'completed';
        this.endTime = Date.now();
      }
    };

    // Start up to concurrency limit
    const initialBatch = Math.min(this.concurrency, this.queue.length);
    for (let i = 0; i < initialBatch; i++) {
      processNext();
    }
  }

  /**
   * Get current status of the stress test
   */
  getStatus() {
    const completed = this.queue.filter(q => q.status === 'completed').length;
    const failed = this.queue.filter(q => q.status === 'failed').length;
    const processing = this.queue.filter(q => q.status === 'processing').length;
    const queued = this.queue.filter(q => q.status === 'queued').length;

    const elapsed = this.startTime
      ? (this.endTime || Date.now()) - this.startTime
      : 0;

    const avgDuration = this.results.length > 0
      ? Math.round(this.results.reduce((sum, r) => sum + r.duration, 0) / this.results.length)
      : 0;

    const avgSeoScore = this.results.length > 0
      ? Math.round(this.results.reduce((sum, r) => sum + r.seoScore, 0) / this.results.length)
      : 0;

    const avgWordCount = this.results.length > 0
      ? Math.round(this.results.reduce((sum, r) => sum + r.wordCount, 0) / this.results.length)
      : 0;

    return {
      status: this.status,
      total: this.queue.length,
      completed,
      failed,
      processing,
      queued,
      progress: Math.round(((completed + failed) / Math.max(this.queue.length, 1)) * 100),
      elapsed,
      concurrency: this.concurrency,
      performance: {
        avgDurationMs: avgDuration,
        avgSeoScore,
        avgWordCount,
        throughput: elapsed > 0 ? Math.round((completed / (elapsed / 1000)) * 100) / 100 : 0
      },
      items: this.queue.map(q => ({
        id: q.id,
        keyword: q.keyword,
        status: q.status,
        duration: q.duration,
        wordCount: q.wordCount,
        seoScore: q.seoScore,
        error: q.error
      })),
      results: this.results
    };
  }

  /**
   * Reset the queue
   */
  reset() {
    this.queue = [];
    this.results = [];
    this.running = false;
    this.activeCount = 0;
    this.totalProcessed = 0;
    this.totalFailed = 0;
    this.startTime = null;
    this.endTime = null;
    this.status = 'idle';
  }
}

// Singleton instance
const stressTestQueue = new StressTestQueue();

module.exports = stressTestQueue;
