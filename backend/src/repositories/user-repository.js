const CrudRepository = require('./crud-repository');
const {User,Ride} = require('../models');
const { where } = require('sequelize');

class UserRepository extends CrudRepository{
    constructor(){
        super(User);
    }

    async getEmailById(email){
        try {
            const user = await User.findOne({
                where:{
                    email:email
                }
            });
            return user;
        } catch (error) {
            throw error;
        }
    }

    async getUserRides(userId) {
    const rides = await Ride.findAll({
      where: {userId},
      order: [["createdAt", "DESC"]],
      include: ["Driver"]
    });
    return rides;
  }

}

module.exports = UserRepository;