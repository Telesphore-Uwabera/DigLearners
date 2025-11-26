// Cleanup Users Script - Keep only specific users and delete the rest
require('dotenv').config();
const { User } = require('../models');
const bcrypt = require('bcryptjs');
const { sequelize } = require('../models');

const KEEP_USERS = [
  {
    email: 'telesphore91073@gmail.com',
    password: '91073@Tecy',
    role: 'admin',
    fullName: 'Telesphore Uwabera'
  },
  {
    email: 'uwaberatelesphore@gmail.com',
    password: '91073@Tecy',
    role: 'teacher',
    fullName: 'Telesphore Uwabera'
  },
  {
    email: 't.uwabera@alustudent.com',
    password: '91073@Tecy',
    role: 'learner',
    fullName: 'Telesphore Uwabera',
    grade: 'Grade 3'
  }
];

async function cleanupUsers() {
  try {
    console.log('🧹 Starting user cleanup...');
    console.log('═══════════════════════════════════════════════════════');

    // Get emails to keep
    const emailsToKeep = KEEP_USERS.map(u => u.email);
    console.log('📋 Users to keep:');
    KEEP_USERS.forEach(user => {
      console.log(`   - ${user.email} (${user.role})`);
    });
    console.log('');

    // Get user IDs to delete
    const usersToDelete = await User.findAll({
      where: {
        email: {
          [require('sequelize').Op.notIn]: emailsToKeep
        }
      },
      attributes: ['id']
    });
    const userIdsToDelete = usersToDelete.map(u => u.id);

    if (userIdsToDelete.length > 0) {
      console.log(`🗑️  Found ${userIdsToDelete.length} user(s) to delete`);
      console.log('   Deleting related records first...');

      // Import all models
      const { 
        Progress, 
        UserBadge, 
        UserLearningClass, 
        LearningClass, 
        Lesson, 
        ClassLesson,
        GamifiedProgress,
        PasswordResetToken
      } = require('../models');
      const { Op } = require('sequelize');

      // Delete related records
      const deletedProgress = await Progress.destroy({
        where: { userId: { [Op.in]: userIdsToDelete } }
      });
      console.log(`   ✅ Deleted ${deletedProgress} progress records`);

      const deletedUserBadges = await UserBadge.destroy({
        where: { 
          [Op.or]: [
            { userId: { [Op.in]: userIdsToDelete } },
            { awardedBy: { [Op.in]: userIdsToDelete } }
          ]
        }
      });
      console.log(`   ✅ Deleted ${deletedUserBadges} user badge records`);

      const deletedUserClasses = await UserLearningClass.destroy({
        where: { userId: { [Op.in]: userIdsToDelete } }
      });
      console.log(`   ✅ Deleted ${deletedUserClasses} user class enrollments`);

      const deletedGamifiedProgress = await GamifiedProgress.destroy({
        where: { userId: { [Op.in]: userIdsToDelete } }
      });
      console.log(`   ✅ Deleted ${deletedGamifiedProgress} gamified progress records`);

      const deletedPasswordTokens = await PasswordResetToken.destroy({
        where: { userId: { [Op.in]: userIdsToDelete } }
      });
      console.log(`   ✅ Deleted ${deletedPasswordTokens} password reset tokens`);

      // Update ClassLesson assignedBy to null FIRST (before other updates)
      const classLessonsToUpdate = await ClassLesson.findAll({
        where: { assignedBy: { [Op.in]: userIdsToDelete } },
        attributes: ['id', 'assignedBy']
      });
      console.log(`   Found ${classLessonsToUpdate.length} class lesson records to update`);
      
      if (classLessonsToUpdate.length > 0) {
        // Use raw SQL to ensure the update works
        await sequelize.query(
          `UPDATE class_lessons SET assigned_by = NULL WHERE assigned_by IN (${userIdsToDelete.join(',')})`,
          { type: sequelize.QueryTypes.UPDATE }
        );
        console.log(`   ✅ Updated ${classLessonsToUpdate.length} class lesson assignments (set assignedBy to null)`);
      }

      // Update or delete classes/lessons created by users to delete
      // Reassign classes to a teacher we're keeping
      const teacherToKeep = await User.findOne({ 
        where: { email: 'uwaberatelesphore@gmail.com' },
        attributes: ['id']
      });
      
      if (teacherToKeep) {
        const updatedClasses = await LearningClass.update(
          { teacherId: teacherToKeep.id },
          { where: { teacherId: { [Op.in]: userIdsToDelete } } }
        );
        console.log(`   ✅ Reassigned ${updatedClasses[0]} classes to kept teacher`);

        const updatedLessons = await Lesson.update(
          { teacherId: teacherToKeep.id },
          { where: { teacherId: { [Op.in]: userIdsToDelete } } }
        );
        console.log(`   ✅ Reassigned ${updatedLessons[0]} lessons to kept teacher`);
      } else {
        // If teacher doesn't exist yet, set teacherId to null (if nullable) or we'll create teacher later
        console.log('   ⚠️  Teacher to keep not found yet, will be created later');
      }

      // Now delete the users
      console.log('   Deleting users...');
      const deleteResult = await User.destroy({
        where: {
          id: { [Op.in]: userIdsToDelete }
        }
      });
      console.log(`✅ Deleted ${deleteResult} user(s)`);
    } else {
      console.log('✅ No users to delete');
    }
    console.log('');

    // Ensure the users we want to keep exist and have correct passwords
    console.log('✅ Ensuring users exist with correct credentials...');
    
    for (const userData of KEEP_USERS) {
      const { password, ...userFields } = userData;
      const passwordHash = await bcrypt.hash(password, 12);

      const [user, created] = await User.findOrCreate({
        where: { email: userData.email },
        defaults: {
          ...userFields,
          passwordHash
        }
      });

      if (created) {
        console.log(`✅ Created: ${userData.email} (${userData.role})`);
      } else {
        // Update existing user to ensure correct password and role
        await user.update({
          fullName: userData.fullName,
          role: userData.role,
          passwordHash,
          ...(userData.grade && { grade: userData.grade })
        });
        console.log(`✅ Updated: ${userData.email} (${userData.role})`);
      }
    }

    // Verify final state
    console.log('');
    console.log('📊 Final user count:');
    const allUsers = await User.findAll({
      attributes: ['id', 'email', 'fullName', 'role', 'grade'],
      order: [['role', 'ASC'], ['email', 'ASC']]
    });

    console.log(`   Total users: ${allUsers.length}`);
    allUsers.forEach(user => {
      console.log(`   - ${user.email} (${user.role}${user.grade ? `, ${user.grade}` : ''})`);
    });

    console.log('');
    console.log('═══════════════════════════════════════════════════════');
    console.log('🎉 User cleanup completed successfully!');
    console.log('');
    console.log('🔑 Final Login Credentials:');
    console.log('');
    console.log('📌 Admin:');
    console.log('   Email: telesphore91073@gmail.com');
    console.log('   Password: 91073@Tecy');
    console.log('');
    console.log('📌 Teacher:');
    console.log('   Email: uwaberatelesphore@gmail.com');
    console.log('   Password: 91073@Tecy');
    console.log('');
    console.log('📌 Student:');
    console.log('   Email: t.uwabera@alustudent.com');
    console.log('   Password: 91073@Tecy');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error during cleanup:', error);
    process.exit(1);
  }
}

// Run if executed directly
if (require.main === module) {
  sequelize.authenticate()
    .then(() => {
      console.log('✅ Database connected');
      console.log('   Database:', sequelize.getDialect());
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
}

module.exports = { cleanupUsers };

