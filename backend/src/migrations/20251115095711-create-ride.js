'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Rides', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull:false,
        references:{
          model:'Users',
          key:'id'
        }
      },
      driverId: {
        type: Sequelize.INTEGER,
        allowNull:true,
        references:{
          model:'Drivers',
          key:'id'
        }
      },
      pickupLocation: {
        type: Sequelize.STRING,
        allowNull:false
      },
      dropLocation: {
        type: Sequelize.STRING,
        allowNull:false
      },
      pickupLat: {
      type: Sequelize.FLOAT,
      allowNull: false
    },

    pickupLng: {
      type: Sequelize.FLOAT,
      allowNull: false
    },

    dropLat: {
      type: Sequelize.FLOAT,
      allowNull: false
    },

    dropLng: {
      type: Sequelize.FLOAT,
      allowNull: false
    },

    distance: {
      type: Sequelize.FLOAT,
      allowNull: false
    },
    fare: {
        type: Sequelize.FLOAT,
        allowNull:false
      },
    driverLocation: {
      type: Sequelize.STRING,
      allowNull: true
    },
   status: {
      type: Sequelize.ENUM(
        "REQUESTED",
        "ACCEPTED",
        "IN_PROGRESS",
        "COMPLETED",
        "CANCELLED"
      ),
      allowNull: false,
      defaultValue: "REQUESTED"
    },

    startedAt: {
      type: Sequelize.DATE,
      allowNull: true
    },

    completedAt: {
      type: Sequelize.DATE,
      allowNull: true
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
    await queryInterface.dropTable('Rides');
  }
};