const ordersService = require('../services/orders.service');
const response = require('../utils/response');

exports.getUnassigned = async (req, res) => {
    try {
        const data = await ordersService.getUnassignedOrders(req.query);
        response.success(res, data);
    } catch (err) {
        response.error(res, err.message);
    }
};
