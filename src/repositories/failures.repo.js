const db = require('../config/db');

class FailuresRepository {
    async logFailure(jobId, orderId, reason, connection) {
        // Use provided connection if transaction, otherwise standard pool
        const conn = connection || db;
        await conn.query(
            `INSERT INTO assignment_failures (job_id, order_id, reason, status) VALUES (?, ?, ?, 'PENDING') 
         ON DUPLICATE KEY UPDATE reason = VALUES(reason), retry_count = retry_count, status = 'PENDING'`,
            [jobId, orderId, reason]
        );
    }

    async getFailuresByJob(jobId) {
        const [rows] = await db.query(`SELECT * FROM assignment_failures WHERE job_id = ?`, [jobId]);
        return rows;
    }

    async getPendingFailures() {
        const [rows] = await db.query(`
        SELECT * FROM assignment_failures 
        WHERE status = 'PENDING' 
        AND (next_retry_at IS NULL OR next_retry_at <= NOW())
        LIMIT 100
      `);
        return rows;
    }

    async updateOnlyFailureStatus(failureId, status, connection) {
        const conn = connection || db;
        await conn.query(`UPDATE assignment_failures SET status = ? WHERE failure_id = ?`, [status, failureId]);
    }

    async updateRetry(failureId, nextRetryDate, connection) {
        const conn = connection || db;
        await conn.query(
            `UPDATE assignment_failures SET retry_count = retry_count + 1, next_retry_at = ? WHERE failure_id = ?`,
            [nextRetryDate, failureId]
        );
    }

    async markGivenUp(failureId, connection) {
        const conn = connection || db;
        await conn.query(`UPDATE assignment_failures SET status = 'GAVE_UP' WHERE failure_id = ?`, [failureId]);
    }
}

module.exports = new FailuresRepository();
