const CrudRepository = require('./crud-repository');
const {Driver,Ride} = require('../models');

class DriverRepository extends CrudRepository{
    constructor(){
        super(Driver);
    }

    async getPhone(phone){
        try {
            const driver = await Driver.findOne({
                where:{
                    phone:phone
                }
            });
            return driver;
        } catch (error) {
            throw error;
        }
    }

    async getAssignedRides(driverId){
      const ride = await Ride.findAll({
        where: {driverId},
        order: [["createdAt", "DESC"]],
        include:["User"]
      })
      return ride;
  }


}

module.exports = DriverRepository;