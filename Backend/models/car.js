/** @format */


import mongoose from "mongoose";


const PartSchema = new mongoose.Schema({

    battery: {type: String},
    tires: {type: String},
    carWashed: {type: String},
    engine: {type: String},
    brakes: {type: String},

})

const fluidSchema = new mongoose.Schema({
    oil: {type: String},
    windshield: {type: String},
    powerSteering: {type: String},
    coolant: {type: String}
})

const Carschema = new mongoose.Schema({
    CarId: {type: String, required: true},
    make: {type:String, required: true},
    model: {type:String, required: true},
    year: {type:String, required: true},
    registration: {type: String},
    inspection: {type: String},
    mileage: {type: Number, required: true},
    insurance: {type: String, required: true},
    favorited: {type:Boolean},
    parts: [PartSchema],
    fluids: [fluidSchema]
});





const car = mongoose.model("car", Carschema);

export default car;  // default export
export { Carschema }; // named export