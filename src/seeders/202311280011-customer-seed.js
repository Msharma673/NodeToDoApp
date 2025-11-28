'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert(
      'customers',
      [
        {
          name: 'Rahul Verma',
          email: 'rahul.verma@example.com',
          phone: '9876543210',
          city: 'Delhi',
          age: 32,
          created_at: now,
          updated_at: now
        },
        {
          name: 'Kavya Nair',
          email: 'kavya.nair@example.com',
          phone: '9123456780',
          city: 'Bengaluru',
          age: 28,
          created_at: now,
          updated_at: now
        }
      ],
      {}
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('customers', null, {});
  }
};
