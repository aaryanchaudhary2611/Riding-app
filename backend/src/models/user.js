'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      User.hasMany(models.Ride, {
        foreignKey: "userId",
        onDelete:"SET NULL",
        onUpdate:"CASCADE"
      });
    }
  }
  User.init({
    name: {
      type:DataTypes.STRING,
      allowNull: false
    },
    phone:{
      type:DataTypes.STRING,
      allowNull: false,
      validate:{
          notNull: true,
          notEmpty: true,
          len:[10,10]
        }
    },
    email: {
      type:DataTypes.STRING,
      allowNull:false,
      validate:{
        isEmail: true
      }
    },
    password: {
      type:DataTypes.STRING,
      allowNull:false,
        validate:{
          len: [8,100]
        }
    }
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};