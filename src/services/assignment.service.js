const db = require('../config/db');
const ordersRepo = require('../repositories/orders.repo');
const couriersRepo = require('../repositories/couriers.repo');
const jobsRepo = require('../repositories/jobs.repo');
const assignmentsRepo = require('../repositories/assignments.repo');
const failuresRepo = require('../repositories/failures.repo');
const logger = require('../utils/logger');

class AssignmentService {
    async bulkAssign({ batchSize = 50, strategy = 'MAX_REMAINING_CAPACITY', date }) {
        const jobDate = date || new Date().toISOString().split('T')[0];
        const jobId = await jobsRepo.createJob();

        this.runJob(jobId, batchSize, strategy, jobDate).catch(err => {
            logger.error(`Job ${jobId} failed fatally:`, err);
            jobsRepo.updateJob(jobId, { status: 'FAILED', notes: err.message });
        });

        return { jobId, status: 'RUNNING', message: 'Bulk assignment triggered' };
    }

    async runJob(jobId, batchSize, strategy, date) {
        let totalOrders = 0;
        let totalAssigned = 0;
        let totalFailed = 0;

        logger.info(`Starting Job ${jobId} for date ${date}`);

        try {
            while (true) {
                let connection = await db.getConnection();
                await connection.beginTransaction();

                try {
                    const claimedCount = await ordersRepo.claimOrders(batchSize, connection);
                    if (claimedCount === 0) {
                        await connection.commit();
                        connection.release();
                        break;
                    }

                    const orders = await ordersRepo.fetchProcessingOrders(batchSize, connection);
                    totalOrders += orders.length;

                    for (const order of orders) {
                        try {
                            await this.assignOrder(order, date, jobId, strategy, connection);
                            totalAssigned++;
                        } catch (err) {
                            await failuresRepo.logFailure(jobId, order.order_id, err.message, connection);
                            await ordersRepo.updateStatus(order.order_id, 'UNASSIGNED', connection);
                            totalFailed++;
                        }
                    }

                    await connection.commit();
                } catch (err) {
                    await connection.rollback();
                    logger.error(`Batch transaction failed:`, err);
                    throw err;
                } finally {
                    connection.release();
                }
            }

            await jobsRepo.updateJob(jobId, {
                status: 'COMPLETED',
                totalOrders,
                totalAssigned,
                totalFailed
            });
            logger.info(`Job ${jobId} Completed. Orders: ${totalOrders}, Assigned: ${totalAssigned}, Failed: ${totalFailed}`);

        } catch (err) {
            logger.error(`Job ${jobId} Loop Error`, err);
            await jobsRepo.updateJob(jobId, {
                status: 'FAILED',
                totalOrders,
                totalAssigned,
                totalFailed,
                notes: err.message
            });
        }
    }

    async assignOrder(order, date, jobId, strategy, connection) {
        // Find candidates (Not locked yet)
        const candidates = await couriersRepo.findCandidatesWithLock(
            order.delivery_city,
            order.delivery_zone,
            date,
            connection
        );

        let selectedCourier = null;

        if (candidates.length > 0) {
            if (strategy === 'MAX_REMAINING_CAPACITY') {
                candidates.sort((a, b) => b.remaining_capacity - a.remaining_capacity);
                selectedCourier = candidates[0];
            } else {
                selectedCourier = candidates[0];
            }
        }

        if (!selectedCourier) {
            throw new Error('No courier available');
        }

        if (selectedCourier.remaining_capacity <= 0) {
            throw new Error('Courier capacity full');
        }

        // Lock Courier Stats
        const lockedStat = await couriersRepo.lockDailyStat(selectedCourier.id, date, connection);

        const currentAssigned = lockedStat ? lockedStat.assigned_count : 0;
        const actualRemaining = selectedCourier.daily_capacity - currentAssigned;

        if (actualRemaining <= 0) {
            throw new Error('Courier capacity full (after lock)');
        }

        await assignmentsRepo.createAssignment(jobId, order.order_id, selectedCourier.id, date, connection);
        await couriersRepo.incrementAssignedCount(selectedCourier.id, date, connection);
        await ordersRepo.updateStatus(order.order_id, 'ASSIGNED', connection);
    }

    async getJobStatus(jobId) {
        const job = await jobsRepo.getJob(jobId);
        if (!job) return null;

        const failures = await failuresRepo.getFailuresByJob(jobId);
        return { ...job, failures };
    }
}

module.exports = new AssignmentService();
