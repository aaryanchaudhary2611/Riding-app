'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Drivers', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      name: {
        type: Sequelize.STRING,
        allowNull:false
      },
      phone: {
        type: Sequelize.STRING,
        allowNull:false,
        validate:{
          len:[10,10]
        }
      },
      carNumber: {
        type: Sequelize.STRING,
        allowNull:false
      },
      password: {
        type: Sequelize.STRING,
        allowNull:false,
        validate:{
          len:[8,100]
        }
      },
      isOnline: {
        type: Sequelize.BOOLEAN,
        defaultValue:false
      },
    currentLat: {
      type: Sequelize.FLOAT,
      allowNull: true
    },
    currentLng: {
      type:Sequelize.FLOAT,
      allowNull:true
    },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Drivers');
  }
};