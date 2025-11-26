// Safe User Seeder - Adds users without dropping existing data
require('dotenv').config(); // Load environment variables
const { User } = require('../models');
const bcrypt = require('bcryptjs');
const { sampleData } = require('./sampleData');

async function addUsers() {
  try {
    console.log('🚀 Adding users to database...');
    console.log('═══════════════════════════════════════════════════════');

    // Create admin users
    console.log('⚙️ Creating admin users...');
    const admins = [];
    for (const adminData of sampleData.admin) {
      const existingAdmin = await User.findOne({ where: { email: adminData.email } });
      if (existingAdmin) {
        console.log(`⏭️  Admin already exists: ${adminData.email}`);
        admins.push(existingAdmin);
      } else {
        const { password, ...userData } = adminData;
        const passwordHash = await bcrypt.hash(password, 12);
        const admin = await User.create({
          ...userData,
          passwordHash
        });
        admins.push(admin);
        console.log(`✅ Created admin: ${admin.fullName} (${admin.email})`);
      }
    }

    // Create teacher users
    console.log('\n👨‍🏫 Creating teacher users...');
    const teachers = [];
    for (const teacherData of sampleData.teachers) {
      const existingTeacher = await User.findOne({ where: { email: teacherData.email } });
      if (existingTeacher) {
        console.log(`⏭️  Teacher already exists: ${teacherData.email}`);
        teachers.push(existingTeacher);
      } else {
        const { password, ...userData } = teacherData;
        const passwordHash = await bcrypt.hash(password, 12);
        const teacher = await User.create({
          ...userData,
          passwordHash
        });
        teachers.push(teacher);
        console.log(`✅ Created teacher: ${teacher.fullName} (${teacher.email})`);
      }
    }

    // Create student users
    console.log('\n👨‍🎓 Creating student users...');
    const students = [];
    for (const studentData of sampleData.students) {
      const existingStudent = await User.findOne({ where: { email: studentData.email } });
      if (existingStudent) {
        console.log(`⏭️  Student already exists: ${studentData.email}`);
        students.push(existingStudent);
      } else {
        const { password, ...userData } = studentData;
        const passwordHash = await bcrypt.hash(password, 12);
        const student = await User.create({
          ...userData,
          passwordHash
        });
        students.push(student);
        console.log(`✅ Created student: ${student.fullName} (${student.email}) - Grade ${student.grade}`);
      }
    }

    console.log('\n═══════════════════════════════════════════════════════');
    console.log('🎉 User seeding completed!');
    console.log('\n📋 Summary:');
    console.log(`⚙️  Admins: ${admins.length}`);
    console.log(`👨‍🏫 Teachers: ${teachers.length}`);
    console.log(`👨‍🎓 Students: ${students.length}`);

    console.log('\n🔑 Login Credentials:');
    console.log('\n📌 Admin:');
    console.log('   Email: telesphore91073@gmail.com');
    console.log('   Password: 91073@Tecy');
    
    console.log('\n📌 Teachers:');
    sampleData.teachers.forEach(teacher => {
      console.log(`   ${teacher.fullName}: ${teacher.email} / ${teacher.password}`);
    });
    
    console.log('\n📌 Sample Students:');
    console.log(`   ${sampleData.students[0].fullName}: ${sampleData.students[0].email} / ${sampleData.students[0].password}`);
    console.log(`   ${sampleData.students[1].fullName}: ${sampleData.students[1].email} / ${sampleData.students[1].password}`);
    console.log(`   ... and ${sampleData.students.length - 2} more students`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error adding users:', error);
    process.exit(1);
  }
}

// Run if executed directly
if (require.main === module) {
  const { sequelize } = require('../models');
  sequelize.authenticate()
    .then(() => {
      console.log('✅ Database connected');
      return addUsers();
    })
    .catch(error => {
      console.error('❌ Database connection failed:', error);
      process.exit(1);
    })
    .finally(() => {
      sequelize.close();
    });
}

module.exports = { addUsers };

