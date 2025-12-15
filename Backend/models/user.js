/** @format */

import mongoose from "mongoose";
import { Carschema } from "./car.js";


const LicenseSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  expiration: { type: String, reqired: true }
})

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, trim: true },
  user_id: { type: Number, required: true, unique: true },
  password: {
    type: String, // ✅ bcrypt hash is a string
    required: true,
    trim: true
  },
  license: [LicenseSchema],
  name: { type: String, required: true, trim: true },
  zipCode: { type: Number },
  car: [Carschema],
  MechId: {type:Number},
  role: {
    type: String, // ✅ you’re saving "Mechanic" or "Not Mechanic"
    enum: ["Mechanic", "Not Mechanic"], // optional validation
    required: true,
  },
  FavoriteMechs: {
    type: [Number],   // Array of numbers
    default: []       // Always initialize as empty array
  }
});




const user = mongoose.model("user", UserSchema);

export default user;  // default export
