const db = require('../config/db');

class JobsRepository {
    async createJob() {
        const [result] = await db.query(
            `INSERT INTO assignment_jobs (started_at, status) VALUES (NOW(), 'RUNNING')`
        );
        return result.insertId;
    }

    async getJob(jobId) {
        const [rows] = await db.query(`SELECT * FROM assignment_jobs WHERE job_id = ?`, [jobId]);
        return rows[0];
    }

    async updateJob(jobId, { status, totalOrders, totalAssigned, totalFailed, notes }) {
        let query = 'UPDATE assignment_jobs SET ';
        const params = [];
        const updates = [];

        if (status) { updates.push('status = ?'); params.push(status); }
        if (status === 'COMPLETED' || status === 'FAILED') { updates.push('finished_at = NOW()'); }

        if (totalOrders !== undefined) { updates.push('total_orders = ?'); params.push(totalOrders); }
        if (totalAssigned !== undefined) { updates.push('total_assigned = ?'); params.push(totalAssigned); }
        if (totalFailed !== undefined) { updates.push('total_failed = ?'); params.push(totalFailed); }
        if (notes) { updates.push('notes = ?'); params.push(notes); }

        query += updates.join(', ') + ' WHERE job_id = ?';
        params.push(jobId);

        await db.query(query, params);
    }
}

module.exports = new JobsRepository();
