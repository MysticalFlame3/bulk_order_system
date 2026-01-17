const assignmentService = require('../services/assignment.service');
const response = require('../utils/response');

exports.bulkAssign = async (req, res) => {
    try {
        const { batch_size, strategy, date } = req.body;
        const result = await assignmentService.bulkAssign({
            batchSize: batch_size || 50, // default batch size
            strategy,
            date
        });
        response.success(res, result);
    } catch (err) {
        response.error(res, err.message);
    }
};

exports.getJobStatus = async (req, res) => {
    try {
        const { jobId } = req.params;
        const job = await assignmentService.getJobStatus(jobId);
        if (!job) {
            return response.error(res, 'Job not found', 404);
        }
        response.success(res, job);
    } catch (err) {
        response.error(res, err.message);
    }
};
