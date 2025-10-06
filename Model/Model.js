 const mongoose = require('mongoose')
 const {Schema,model} = mongoose

 const userSchema = new Schema({
       Username:{type:String,required:true},
       Email:{type:String,required:true,unique:true},
       Password:{type:String,required:true}
 })

 module.exports = model('user',userSchema) 





 
