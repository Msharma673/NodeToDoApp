const app = require('./app');
const config = require('./config/env');
const sequelize = require('./config/database');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    app.listen(config.port, () => {
      console.log(`Server is running on port ${config.port}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
})();
