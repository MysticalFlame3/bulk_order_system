class AssignmentsRepository {
    async createAssignment(jobId, orderId, courierId, date, connection) {
        await connection.query(
            `INSERT INTO order_assignments (job_id, order_id, courier_id, assignment_date) VALUES (?, ?, ?, ?)`,
            [jobId, orderId, courierId, date]
        );
    }
}

module.exports = new AssignmentsRepository();
