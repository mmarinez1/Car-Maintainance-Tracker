/** @format */

import mongoose from "mongoose";


const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 }
});


const MechanicSchema = new mongoose.Schema({
  rating: { type: Number, required: true },
  location: { type: String, required: true, trim: true },
  mechId: { type: Number, required: true, unique: true },
  StoreName: { type: String, required: true, trim: true },
  Service: {
    type: [ServiceSchema],
    required: true,
    validate: {
      validator: (arr) => arr.length > 0,
      message: "At least one service must be provided"
    }
  },
  StoreLink: { type: String, trim: true },
  OpenHours: { type: String, required: true },
  SharedVehicles: {
    type: [String],   // Array of CarIds
    default: []       // Always initialize as empty array
  }
})

const mechanic = mongoose.model("mechanic", MechanicSchema);

export default mechanic;  // default export

