const app = require('./app');
const env = require('./src/config/env');
const logger = require('./src/utils/logger');

app.listen(env.PORT, () => {
    logger.info(`Server running on port ${env.PORT}`);
});
