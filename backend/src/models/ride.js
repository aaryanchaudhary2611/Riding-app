'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Ride extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Ride.belongsTo(models.User,{
        foreignKey: "userId",
        onDelete: "SET NULL",
        onUpdate: "CASCADE"
      });

      Ride.belongsTo(models.Driver, {
        foreignKey: "driverId",
        onDelete: "SET NULL",
        onUpdate: "CASCADE"
      }) ;

    }
  }
  Ride.init({
    userId: {
      type:DataTypes.INTEGER,
      allowNull:false
    },
    driverId: {
      type:DataTypes.INTEGER,
      allowNull:true
    },
    pickupLocation: {
      type: DataTypes.STRING,
      allowNull:false
    },
    dropLocation: {
      type:DataTypes.STRING,
      allowNull:false
    },
    fare: {
      type:DataTypes.FLOAT,
      allowNull:false
    },
    pickupLat:{
      type: DataTypes.FLOAT,
      allowNull:false
    },
    pickupLng:{
      type:DataTypes.FLOAT,
      allowNull: false
    },
    dropLat:{
      type:DataTypes.FLOAT,
      allowNull: false
    },
    dropLng:{
      type:DataTypes.FLOAT,
      allowNull:false
    },
    status: {
      type: DataTypes.ENUM("REQUESTED", "ACCEPTED", "IN_PROGRESS", "COMPLETED", "CANCELLED"),
      allowNull: false,
      defaultValue: "REQUESTED"
    },
    distance:{
      type: DataTypes.FLOAT,
      allowNull:false
    },
    startedAt: {
      type: DataTypes.DATE,
      allowNull: true,    
      },
    completedAt: {
      type: DataTypes.DATE,
      allowNull: true,    
      }
  }, {
    sequelize,
    modelName: 'Ride',
  });
  return Ride;
};