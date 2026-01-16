'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Driver extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Driver.hasMany(models.Ride, {
        foreignKey: "driverId",
        onDelete: "SET NULL",
        onUpdate: "CASCADE"
      });
    }
  }
  Driver.init({
    name: {
      type:DataTypes.STRING,
      allowNull:false
    },
    phone: {
      type:DataTypes.STRING,
      allowNull:false,
      validate:{
        len:[10,10]
      }
    },
    carNumber: {
      type:DataTypes.STRING,
      allowNull:false
    },
    password: {
      type:DataTypes.STRING,
      allowNull:false,
      validate:{
        len:[8,100]
      }
    },
    isOnline: {
      type:DataTypes.BOOLEAN,
      defaultValue:false
    },
    currentLat :{
      type: DataTypes.FLOAT,
      allowNull: true
    },
    currentLng: {
      type:DataTypes.FLOAT,
      allowNull:true
    }
  }, {
    sequelize,
    modelName: 'Driver',
  });
  return Driver;
};