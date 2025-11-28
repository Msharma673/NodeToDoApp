'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert(
      'employees',
      [
        {
          first_name: 'Aarav',
          last_name: 'Sharma',
          email: 'aarav.sharma@example.com',
          salary: 65000,
          status: 'active',
          created_at: now,
          updated_at: now
        },
        {
          first_name: 'Diya',
          last_name: 'Patel',
          email: 'diya.patel@example.com',
          salary: 72000,
          status: 'active',
          created_at: now,
          updated_at: now
        }
      ],
      {}
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('employees', null, {});
  }
};
