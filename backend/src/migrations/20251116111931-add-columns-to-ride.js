'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.addColumn('Rides', 'paymentStatus', {
      type: Sequelize.ENUM("PENDING", "PAID"),
      defaultValue: "PENDING",
      allowNull: false
    })

    await queryInterface.addColumn('Rides', 'cancelledBy', {
      type: Sequelize.ENUM("USER", "DRIVER","NONE"),
      defaultValue: "NONE"
    })

  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
     await queryInterface.removeColumn('Ridess', 'paymentStatus');
    await queryInterface.removeColumn('Rides', 'cancelledBy');
  }
};
