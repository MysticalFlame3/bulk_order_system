const db = require('../config/db');

class OrdersRepository {
    async findUnassigned({ page = 1, limit = 50, city, zone }) {
        const offset = (page - 1) * limit;
        let query = `SELECT * FROM orders WHERE status IN ('NEW', 'UNASSIGNED')`;
        const params = [];

        if (city) {
            query += ` AND delivery_city = ?`;
            params.push(city);
        }
        if (zone) {
            query += ` AND delivery_zone = ?`;
            params.push(zone);
        }

        query += ` ORDER BY order_date ASC LIMIT ? OFFSET ?`;
        params.push(parseInt(limit), parseInt(offset));

        const [rows] = await db.query(query, params);

        // Get total count for pagination
        let countQuery = `SELECT COUNT(*) as total FROM orders WHERE status IN ('NEW', 'UNASSIGNED')`;
        const countParams = [];
        if (city) {
            countQuery += ` AND delivery_city = ?`;
            countParams.push(city);
        }
        if (zone) {
            countQuery += ` AND delivery_zone = ?`;
            countParams.push(zone);
        }
        const [countRows] = await db.query(countQuery, countParams);
        const total = countRows[0].total;

        return {
            orders: rows,
            total,
            page: parseInt(page),
            limit: parseInt(limit)
        };
    }

    async claimOrders(limit, connection) {
        const query = `
      UPDATE orders
      SET status = 'PROCESSING'
      WHERE status IN ('NEW', 'UNASSIGNED')
      ORDER BY order_date ASC
      LIMIT ?
    `;
        const [result] = await connection.query(query, [limit]);
        return result.affectedRows;
    }

    async fetchProcessingOrders(limit, connection) {
        const query = `
      SELECT * FROM orders
      WHERE status = 'PROCESSING'
      ORDER BY order_date ASC
      LIMIT ?
    `;
        const [rows] = await connection.query(query, [limit]);
        return rows;
    }

    async findById(orderId) {
        const query = `SELECT * FROM orders WHERE order_id = ?`;
        const [rows] = await db.query(query, [orderId]);
        return rows[0];
    }

    async updateStatus(orderId, status, connection) {
        const query = `UPDATE orders SET status = ? WHERE order_id = ?`;
        await connection.query(query, [status, orderId]);
    }
}

module.exports = new OrdersRepository();
