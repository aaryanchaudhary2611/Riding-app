const CrudRepository = require('./crud-repository');
const { Ride, Driver } = require("../models");
const { sequelize } = require("../models");
const { where } = require('sequelize');
class RideRepository extends CrudRepository {

  constructor(){
    super(Ride);
  }

  async findRide(rideId){
    console.log("rideId",rideId);
    try {
      const ride = await Ride.findOne({
        where: {
          id: rideId
        }
      })
      return ride;
    } catch (error) {
        throw error; 
    }
  }

  async getRide(rideId){
    try{
      const ride = await Ride.findOne({
        where: {id: rideId},
        include: ["User", "Driver"]
      });
      return ride;
    }
    catch(error){
      throw error;
    }
  }

  async create(data) {
    try {
        const ride = await Ride.create(data); 
        return ride;
    } catch (error) {
        throw error;
    }
  }

  async findNearestDriver(lat, lng) {
    try {
        const driver =  await Driver.findOne({
      where: { isOnline: true },
      order: [
        [
          sequelize.literal(
            `ABS(currentLat - ${lat}) + ABS(currentLng - ${lng})`
          ),
          "ASC"
        ]
      ]
    });
        return driver;
        } catch (error) {
            throw error;
        }
  }

}


module.exports = RideRepository;
