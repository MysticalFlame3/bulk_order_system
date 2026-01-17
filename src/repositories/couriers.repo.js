const db = require('../config/db');

class CouriersRepository {
    async findAvailable({ city, zone, date }) {
        // date should be 'YYYY-MM-DD'
        const query = `
      SELECT 
        c.id, c.name, c.daily_capacity,
        COALESCE(cds.assigned_count, 0) as assigned_count,
        (c.daily_capacity - COALESCE(cds.assigned_count, 0)) as remaining_capacity
      FROM couriers c
      JOIN courier_locations cl ON c.id = cl.courier_id
      LEFT JOIN courier_daily_stats cds ON c.id = cds.courier_id AND cds.stat_date = ?
      WHERE cl.city = ?
      ${zone ? 'AND cl.zone = ?' : ''}
      AND c.is_active = 1
      HAVING remaining_capacity > 0
    `;

        const params = [date, city];
        if (zone) params.push(zone);

        const [rows] = await db.query(query, params);
        return rows;
    }

    // Used within transaction
    async findCandidatesWithLock(city, zone, date, connection) {
        // We select couriers serving this location.
        // We also join with stats to get current capacity.
        // NOTE: This does NOT lock the rows. We will lock individual courier stats later.
        const query = `
      SELECT 
        c.id, c.name, c.daily_capacity,
        COALESCE(cds.assigned_count, 0) as assigned_count,
        (c.daily_capacity - COALESCE(cds.assigned_count, 0)) as remaining_capacity
      FROM couriers c
      JOIN courier_locations cl ON c.id = cl.courier_id
      LEFT JOIN courier_daily_stats cds ON c.id = cds.courier_id AND cds.stat_date = ?
      WHERE cl.city = ? 
      ${zone ? 'AND cl.zone = ?' : ''}
      AND c.is_active = 1
    `;
        const params = [date, city];
        if (zone) params.push(zone);

        const [rows] = await connection.query(query, params);
        return rows;
    }

    // Lock specific courier stat row
    async lockDailyStat(courierId, date, connection) {
        // First ensure row exists (idempotent insert)
        await connection.query(
            `INSERT IGNORE INTO courier_daily_stats (courier_id, stat_date, assigned_count) VALUES (?, ?, 0)`,
            [courierId, date]
        );

        // Now select for update
        const [rows] = await connection.query(
            `SELECT * FROM courier_daily_stats WHERE courier_id = ? AND stat_date = ? FOR UPDATE`,
            [courierId, date]
        );
        return rows[0];
    }

    async incrementAssignedCount(courierId, date, connection) {
        await connection.query(
            `UPDATE courier_daily_stats SET assigned_count = assigned_count + 1 WHERE courier_id = ? AND stat_date = ?`,
            [courierId, date]
        );
    }

    async getCourierDetails(courierId, connection) {
        const [rows] = await connection.query('SELECT * FROM couriers WHERE id = ?', [courierId]);
        return rows[0];
    }
}

module.exports = new CouriersRepository();
