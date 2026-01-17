const ordersRepo = require('../repositories/orders.repo');

class OrdersService {
    async getUnassignedOrders(params) {
        return await ordersRepo.findUnassigned(params);
    }
}

module.exports = new OrdersService();
