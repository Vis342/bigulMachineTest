require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const { sequelize } = require('./models');
const logger = require('./config/logger');
const rateLimitMiddleware = require('./middlewares/rateLimit.middleware');
const errorMiddleware = require('./middlewares/error.middleware');
const routes = require('./routes');

const app = express();

app.set('trust proxy', 1);
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
app.use(rateLimitMiddleware);
app.use(morgan('combined', { stream: logger.stream }));

app.use('/api/v1', routes);

app.use(errorMiddleware);

app.set('port', process.env.PORT || 4000);

app.start = async () => {
  try {
    await sequelize.authenticate();
    logger.info('Database connected successfully.');
  } catch (error) {
    logger.error('Unable to connect to the database.', { error });
    throw error;
  }

  return app;
};

module.exports = app;
