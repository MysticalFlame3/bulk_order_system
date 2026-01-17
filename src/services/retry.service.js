const failuresRepo = require('../repositories/failures.repo');
const ordersRepo = require('../repositories/orders.repo');
const assignmentService = require('./assignment.service');
const db = require('../config/db');
const logger = require('../utils/logger');

class RetryService {
    async processRetries() {
        const failures = await failuresRepo.getPendingFailures();
        logger.info(`Found ${failures.length} pending failures to retry.`);

        for (const failure of failures) {
            if (failure.retry_count >= 3) {
                await failuresRepo.markGivenUp(failure.failure_id);
                logger.info(`Failure ${failure.failure_id} given up (max retries).`);
                continue;
            }

            await this.retrySingle(failure);
        }
    }

    async retrySingle(failure) {
        let connection = await db.getConnection();
        await connection.beginTransaction();

        try {
            const order = await ordersRepo.findById(failure.order_id);
            if (!order) {
                // Order deleted?
                await failuresRepo.markGivenUp(failure.failure_id);
                await connection.commit();
                return;
            }

            if (order.status !== 'UNASSIGNED' && order.status !== 'NEW') {
                // Already handled
                await failuresRepo.markGivenUp(failure.failure_id, connection); // Or delete?
                await connection.commit();
                return;
            }

            // Try assignment
            // We pass failure.job_id to track it against original job or create new logic?
            // Usually retries are separate execution. But we can reuse jobId or pass 0.
            // Let's use the original jobId for tracking.

            // We assume today's date for retry or the date of the order? 
            // Capacity is checked against specific date. 
            // If order is old, we might be checking wrong date capacity (e.g. order from yesterday).
            // If order date is 2026-01-17, we should check capacity for 2026-01-17 provided the courier logic supports it.
            // My courier logic uses Date passed to it to check `courier_daily_stats`.
            // The `assignOrder` method takes `date`.
            // We should use `order.order_date` or current date?
            // Usually "daily capacity" is for the day of delivery/assignment.
            // Let's assume we use Current Date aka "Today's Capacity".
            const today = new Date().toISOString().split('T')[0];

            await assignmentService.assignOrder(
                order,
                today,
                failure.job_id,
                'MAX_REMAINING_CAPACITY',
                connection
            );

            // Success
            await failuresRepo.updateOnlyFailureStatus(failure.failure_id, 'RETRIED', connection);
            await connection.commit();
            logger.info(`Failure ${failure.failure_id} (Order ${order.order_id}) successfully retried.`);

        } catch (err) {
            await connection.rollback();
            logger.warn(`Failure ${failure.failure_id} retry failed: ${err.message}`);

            // Calculate next retry
            const now = new Date();
            let minutesToAdd = 1;
            if (failure.retry_count === 1) minutesToAdd = 5;
            if (failure.retry_count === 2) minutesToAdd = 15;

            const nextRetry = new Date(now.getTime() + minutesToAdd * 60000);

            await failuresRepo.updateRetry(failure.failure_id, nextRetry, null); // Use separate connection/implied
        } finally {
            connection.release();
        }
    }
}

module.exports = new RetryService();
