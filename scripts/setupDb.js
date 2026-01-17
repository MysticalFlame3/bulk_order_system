const fs = require('fs');
const path = require('path');
const db = require('../src/config/db');
const logger = require('../src/utils/logger');

(async () => {
    try {
        logger.info('Running Database Setup...');

        const schemaPath = path.join(__dirname, '../sql/schema.sql');
        const seedPath = path.join(__dirname, '../sql/seed.sql');

        const schemaSql = fs.readFileSync(schemaPath, 'utf8');
        const seedSql = fs.readFileSync(seedPath, 'utf8');

        // Split by semicolon to run multiple queries
        // NOTE: Simple split might break if semicolon is in strings, but for this schema it's fine.
        const runQueries = async (sql) => {
            const statements = sql.split(/;\s*$/m).filter(s => s.trim().length > 0);
            for (const statement of statements) {
                if (statement.trim()) {
                    await db.query(statement);
                }
            }
        };

        logger.info('Executing Schema...');
        const schemaStatements = schemaSql.split(';').map(s => s.trim()).filter(s => s.length > 0);
        for (const stmt of schemaStatements) {
            await db.query(stmt);
        }

        logger.info('Executing Seed...');
        const seedStatements = seedSql.split(';').map(s => s.trim()).filter(s => s.length > 0);
        for (const stmt of seedStatements) {
            await db.query(stmt);
        }

        logger.info('Database Setup Complete.');
    } catch (err) {
        logger.error('Setup Failed', err);
    } finally {
        await db.end();
        process.exit(0);
    }
})();
