'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('customers', 'age', {
      type: Sequelize.INTEGER.UNSIGNED,
      allowNull: true,
      after: 'city'
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('customers', 'age');
  }
};

