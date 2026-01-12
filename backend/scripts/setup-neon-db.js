// Setup Neon Database - Creates tables and seeds users
// Run with: node scripts/setup-neon-db.js

require('dotenv').config();
const { Sequelize } = require('sequelize');
const bcrypt = require('bcryptjs');

// Neon connection string
const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_i9PhKGQa3LkJ@ep-sweet-bread-aekzvgy0-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require';

console.log('Using DATABASE_URL:', DATABASE_URL.replace(/:[^:@]+@/, ':****@'));

const sequelize = new Sequelize(DATABASE_URL, {
  logging: console.log,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  define: {
    timestamps: true,
    underscored: true,
    freezeTableName: true
  }
});

async function setupDatabase() {
  try {
    console.log('🔌 Connecting to Neon database...');
    await sequelize.authenticate();
    console.log('✅ Connected successfully!\n');

    // Check what tables exist
    console.log('📋 Checking existing tables...');
    const [tables] = await sequelize.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    
    if (tables.length === 0) {
      console.log('No tables found. Database is empty.\n');
    } else {
      console.log('Found tables:', tables.map(t => t.table_name).join(', '));
    }

    // Import and initialize models
    console.log('\n🔧 Initializing models and creating tables...');
    const { initializeDatabase } = require('../models');
    await initializeDatabase();
    
    console.log('\n✅ Database setup complete!');
    console.log('\n════════════════════════════════════════════');
    console.log('🎉 Try logging in with:');
    console.log('════════════════════════════════════════════');
    console.log('Admin:   telesphore91073@gmail.com / 91073@Tecy');
    console.log('Teacher: pierre@diglearners.rw / teacher123');
    console.log('Student: telesphore@alustudent.com / student123');
    console.log('════════════════════════════════════════════\n');

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

setupDatabase();
