import bcrypt from 'bcrypt';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface) {
    const [existing] = await queryInterface.sequelize.query(
      "SELECT id FROM users WHERE email = 'demo@taskflow.com' LIMIT 1",
    );

    if (existing.length > 0) {
      return;
    }

    const passwordHash = await bcrypt.hash('Demo1234!', 10);
    const now = new Date();

    await queryInterface.bulkInsert('users', [
      {
        name: 'Demo User',
        email: 'demo@taskflow.com',
        password_hash: passwordHash,
        created_at: now,
        updated_at: now,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', { email: 'demo@taskflow.com' });
  },
};
