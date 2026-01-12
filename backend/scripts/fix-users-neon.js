// Fix Users Script for Neon Database
// Run with: node scripts/fix-users-neon.js

const { Sequelize } = require('sequelize');
const bcrypt = require('bcryptjs');

// Neon connection string - replace if different
const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_i9PhKGQa3LkJ@ep-sweet-bread-aekzvgy0-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require';

const sequelize = new Sequelize(DATABASE_URL, {
  logging: console.log,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});

async function fixUsers() {
  try {
    console.log('🔌 Connecting to Neon database...');
    await sequelize.authenticate();
    console.log('✅ Connected successfully!\n');

    // Check existing users (table is lowercase "users")
    console.log('📋 Checking existing users...');
    const [users] = await sequelize.query('SELECT id, email, role, password_hash FROM users');
    console.log(`Found ${users.length} users:`);
    users.forEach(u => console.log(`  - ${u.email} (${u.role})`));

    // Define users with correct passwords
    const usersToFix = [
      {
        fullName: 'Telesphore Uwabera',
        email: 'telesphore91073@gmail.com',
        password: '91073@Tecy',
        role: 'admin'
      },
      {
        fullName: 'Pierre Nkurunziza',
        email: 'pierre@diglearners.rw',
        password: 'teacher123',
        role: 'teacher'
      },
      {
        fullName: 'Telesphore Uwabera',
        email: 'telesphore@alustudent.com',
        password: 'student123',
        role: 'learner'
      }
    ];

    console.log('\n🔧 Fixing/Creating users with properly hashed passwords...\n');

    for (const userData of usersToFix) {
      const passwordHash = await bcrypt.hash(userData.password, 12);
      
      // Check if user exists
      const [existing] = await sequelize.query(
        'SELECT id FROM users WHERE email = :email',
        { replacements: { email: userData.email } }
      );

      if (existing.length > 0) {
        // Update password
        await sequelize.query(
          'UPDATE users SET password_hash = :hash WHERE email = :email',
          { replacements: { hash: passwordHash, email: userData.email } }
        );
        console.log(`✅ Updated password for: ${userData.email}`);
      } else {
        // Create user
        await sequelize.query(
          `INSERT INTO users (full_name, email, password_hash, role, created_at, updated_at) 
           VALUES (:fullName, :email, :hash, :role, NOW(), NOW())`,
          { 
            replacements: { 
              fullName: userData.fullName,
              email: userData.email, 
              hash: passwordHash, 
              role: userData.role 
            } 
          }
        );
        console.log(`✅ Created user: ${userData.email}`);
      }
    }

    // Verify passwords work
    console.log('\n🧪 Verifying passwords...\n');
    for (const userData of usersToFix) {
      const [rows] = await sequelize.query(
        'SELECT password_hash FROM users WHERE email = :email',
        { replacements: { email: userData.email } }
      );
      
      if (rows.length > 0) {
        const isValid = await bcrypt.compare(userData.password, rows[0].password_hash);
        console.log(`  ${userData.email}: ${isValid ? '✅ Password OK' : '❌ Password FAILED'}`);
      }
    }

    console.log('\n════════════════════════════════════════════');
    console.log('🎉 Done! Try logging in with:');
    console.log('════════════════════════════════════════════');
    console.log('Admin:   telesphore91073@gmail.com / 91073@Tecy');
    console.log('Teacher: pierre@diglearners.rw / teacher123');
    console.log('Student: telesphore@alustudent.com / student123');
    console.log('════════════════════════════════════════════\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await sequelize.close();
  }
}

fixUsers();
