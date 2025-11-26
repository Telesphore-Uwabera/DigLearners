// Cleanup Users Script for Render PostgreSQL - Keep only specific users
require('dotenv').config();

// Set Render PostgreSQL connection if not in .env
if (!process.env.DATABASE_URL && !process.env.DB_DIALECT) {
  // Use Render PostgreSQL External Database URL (for local connections)
  process.env.DATABASE_URL = 'postgresql://diglearners_user:Z1WjbnFbv3cXcEK8igYhU9tOJelvC1cJ@dpg-d4jh2ondiees738om01g-a.oregon-postgres.render.com/diglearners';
  process.env.DB_DIALECT = 'postgres';
  process.env.DB_SSL = 'true';
  
  console.log('📝 Using Render PostgreSQL database connection');
  console.log('   Host: dpg-d4jh2ondiees738om01g-a.oregon-postgres.render.com');
  console.log('   Database: diglearners');
  console.log('');
}

// Now run the cleanup
const { cleanupUsers } = require('./cleanup-users');
const { sequelize } = require('../models');

sequelize.authenticate()
  .then(() => {
    console.log('✅ Connected to database:', sequelize.getDialect());
    console.log('   Database:', sequelize.config.database || 'N/A');
    console.log('   Host:', sequelize.config.host || 'N/A');
    console.log('');
    return cleanupUsers();
  })
  .catch(error => {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  })
  .finally(() => {
    sequelize.close();
  });

