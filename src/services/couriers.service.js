const couriersRepo = require('../repositories/couriers.repo');

class CouriersService {
    async getAvailableCouriers(params) {
        const date = params.date || new Date().toISOString().split('T')[0];
        return await couriersRepo.findAvailable({ ...params, date });
    }
}

module.exports = new CouriersService();
