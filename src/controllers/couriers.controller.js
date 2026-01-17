const couriersService = require('../services/couriers.service');
const response = require('../utils/response');

exports.getAvailable = async (req, res) => {
    try {
        const { city } = req.query;
        if (!city) {
            return response.error(res, 'City is required', 400);
        }
        const data = await couriersService.getAvailableCouriers(req.query);
        response.success(res, {
            city: req.query.city,
            zone: req.query.zone,
            couriers: data
        });
    } catch (err) {
        response.error(res, err.message);
    }
};
