const retryService = require('../src/services/retry.service');
const db = require('../src/config/db');
const logger = require('../src/utils/logger');

(async () => {
    try {
        logger.info('Starting Retry Worker...');
        await retryService.processRetries();
        logger.info('Retry Worker Finished.');
    } catch (err) {
        logger.error('Retry Worker Failed', err);
    } finally {
        await db.end();
        process.exit(0);
    }
})();
