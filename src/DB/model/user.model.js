
import mongoose from "mongoose";

const { Schema, model, models ,Types} = mongoose;
const userSchema = new Schema({
 firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    
    email: { type: String, required: true, unique: true },
    phone: { type: String  , required: true},


},{
    timestamps:true,
    toObject:{virtuals:true},
    toJSON:{virtuals:true},
    strict:true,
    strictQuery:true,
    optimisticConcurrency:true
    ,collection:"Books_USERS"
}) 
userSchema.virtual('username').set(function(value){
    const [firstName, lastName] = value.split(' ')  || []
    this.firstName = firstName 
    this.lastName = lastName 
}).get(function(){
    return `${this.firstName} ${this.lastName}`
});

export const UserModel =
  models.User  ||
  model('User', userSchema)