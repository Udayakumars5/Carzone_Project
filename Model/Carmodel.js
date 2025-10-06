 const mongoose = require('mongoose')
 const{Schema, model} = mongoose

const carSchema = new Schema({
      IsPrimary:{type:Boolean,default:false},
      Brand:{type:String},
      Model:{type:String},
      DailyRate:{type:String},
      TransmissionType:{type:String},
      SeatingCapacity:{type:String},
      FuelType:{type:String},
      MilegeType:{type:String},
      PremiumSymbol:{type:String},
      ImageUrl:{type:String}
})
 

module.exports = model ('car' , carSchema)