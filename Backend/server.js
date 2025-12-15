/** @format */

import "dotenv/config";            // automatically calls dotenv.config()
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import car from "./models/car.js";
import mechanic from "./models/mechanic.js";
import user from "./models/user.js";
import { authMiddleware } from "./middleware.js";

const app = express();
app.use(cors())
app.use(express.json());


// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Hello there"))
  .catch((err) => console.error(err));

// Health check
app.get("/", (req, res) => {
  console.log("/ route hit");

  res.send("Car Maintainance Tracker App is running");
});

// ================Cars================

//Get all of the User's Car
app.get("/cars", authMiddleware, async (req, res) => {
  try {
    // Find the logged-in user
    const currentUser = await user.findOne({ user_id: req.user.id }).lean();
    if (!currentUser) {
      return res.status(404).json({ error: "User not found" });
    }

    // Return the user's car array
    res.json(currentUser.car);
  } catch (e) {
    res.status(400).json({ error: "Error fetching cars", details: e.message });
  }
});


//add Car info
app.post("/addCar", authMiddleware, async (req, res) => {

  try {
    const carz = new car(req.body);
    await carz.save();
    await user.findOneAndUpdate({ user_id: req.user.id }, { $push: { car: req.body } }, { new: true, runValidators: true })
    res.status(201).json(carz);
  }
  catch (e) {
    res.status(400).json({ error: "error adding the car", details: e.message })
  }
})

//Get User's Favorite Mechanics
app.get("/FavoriteMechs", authMiddleware, async (req, res) => {
  try {
    // Fetch the user document
    const favoriteUser = await user.findOne({ user_id: req.user.id });

    if (!favoriteUser || !Array.isArray(favoriteUser.FavoriteMechs) || favoriteUser.FavoriteMechs.length === 0) {
      return res.json({ success: true, mechanics: [] });
    }

    // Find all mechanics whose mechId is in the favorite list
    const mechs = await mechanic.find({
      mechId: { $in: favoriteUser.FavoriteMechs },
    });

    res.json({
      success: true,
      mechanics: mechs,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, error: "Server Error" });
  }
});

// Update Favorite Mechanics
app.put("/UpdateFavoriteMechs", authMiddleware, async (req, res) => {
  try {
    // Expect req.body to be an array of mech IDs
    const { favoriteMechs } = req.body;

    if (!Array.isArray(favoriteMechs)) {
      return res.status(400).json({ error: "favoriteMechs must be an array" });
    }

    const updatedUser = await user.findOneAndUpdate(
      { user_id: req.user.id },
      { $set: { FavoriteMechs: favoriteMechs } },
      { new: true } // return the updated document
    );

    return res.status(200).json(updatedUser);
  } catch (e) {
    res.status(400).json({
      error: "Error updating favorites",
      details: e.message,
    });
  }
});


//Update a Car's Info
app.put("/updateCar", authMiddleware, async (req, res) => {
  try {
    const updatedCar = await car.findOneAndUpdate(
      { CarId: req.body.CarId },
      req.body,
      { new: true }
    );

    if (!updatedCar) {
      return res.status(404).json({ message: "Error updating car" });
    }

    // Update car inside user's car array instead of pushing a new one
    await user.findOneAndUpdate(
      { user_id: req.user.id, "car.CarId": req.body.CarId },
      { $set: { "car.$": req.body } },
      { new: true }
    );

    res.json(updatedCar);
  } catch (e) {
    res.status(400).json({ message: "Error in updating" });
  }
});

//Delete a Car by CarID
app.delete("/deleteCar", authMiddleware, async (req, res) => {

  try {
    const removeCar = await car.deleteOne({ CarId: req.body.CarId })
    if (removeCar) {
      await user.findOneAndUpdate({ user_id: req.user.id }, { $pull: { car: req.body } }, { new: true })
      await mechanic.updateMany(
        { SharedVehicles: req.body.CarId },      // find all mechanics that contain CarId
        { $pull: { SharedVehicles: req.body.CarId } }
      );

      res.status(200).json({ message: "Successful Deletion" })
    }
    return res.status(400).json({ message: "didnt want to delete" })

  }
  catch (e) { res.status(400).json({ message: "error in deleting", details: e.message }) }
})

//Delete Mechanic 
app.delete("/deleteMech", authMiddleware, async (req, res) => {
  try {
    const currentUser = await user.findOne({ user_id: req.user.id });

    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!currentUser.MechId) {
      return res.status(400).json({ message: "No mechanic page to delete" });
    }

    // Delete the mechanic page
    await mechanic.deleteOne({ mechId: currentUser.MechId });
    await user.updateMany(
      { FavoriteMechs: currentUser.MechId },
      { $pull: { FavoriteMechs: currentUser.MechId } }
    );


    // Update user role + mechId
    const updatedUser = await user.findOneAndUpdate(
      { user_id: req.user.id },
      { MechId: null, role: "Not Mechanic" },
      { new: true }
    );

    // Generate NEW TOKEN with updated role
    const newToken = jwt.sign(
      {
        id: updatedUser.user_id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "5h" }
    );

    return res.status(200).json({
      message: "Mechanic page successfully deleted",
      token: newToken,
    });

  } catch (e) {
    res.status(400).json({
      message: "Error deleting mechanic page",
      details: e.message,
    });
  }
});



app.post("/AddMech", authMiddleware, async (req, res) => {
  try {
    const mechId = Date.now() + 1; // unique ID
    const addMec = new mechanic({ ...req.body, mechId });
    await addMec.save();

    const updatedUser = await user.findOneAndUpdate(
      { user_id: req.user.id },
      { role: "Mechanic", MechId: mechId },
      { new: true }
    );

    // Generate NEW TOKEN with updated role
    const newToken = jwt.sign(
      {
        id: updatedUser.user_id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "5h" }
    );

    res.status(201).json({
  message: "Mechanic added successfully",
  mechanic: addMec,
  token: newToken   // <-- include token here
});

  } catch (e) {
    res.status(400).json({ message: "Error adding mechanic", details: e.message });
  }
});


//get all mechanics
app.get("/allMechs", async (req, res) => {
  const mechs = await mechanic.find();
  res.json(mechs);
});

//Get Shared Vehicles
app.get("/getSharedVehicles", authMiddleware, async (req, res) => {
  try{
    const currentUser = await user.findOne({user_id: req.user.id})

    const Vehicles = await mechanic.findOne({mechId: currentUser.MechId})

    const carDetails = await car.find({CarId: {$in: Vehicles.SharedVehicles}})
    return res.status(200).json(carDetails)
  }
  catch (e) {
    res.status(500).json({ message: e.message });
  }
})

//Get Mech by ID
app.put("/ShareTOMech", authMiddleware, async (req, res) => {
  try {
    const { mechId, carId } = req.body;

    const mech = await mechanic.findOne({ mechId: mechId });
    if (!mech) return res.status(404).json({ message: "Mechanic not found" });

    // Push carId if not already shared
    if (!mech.SharedVehicles.includes(carId)) {
      mech.SharedVehicles.push(carId)
      await mech.save()
    }

    res.json({ success: true, mechanic: mech });

  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

app.get("/UserInfo", authMiddleware, async (req, res) => {
  try {
    const currentUser = await user.findOne({ user_id: req.user.id });

    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(currentUser);
  } catch (error) {
    res.status(500).json({
      message: "Error in Getting",
      details: error.message,
    });
  }
});


app.put("/UpdateUser", authMiddleware, async (req, res) => {
  try {
    const updatedUser = await user.findOneAndUpdate(
      { user_id: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({
      message: "Error in updating",
      details: error.message,
    });
  }
});


//update specific mechanic info
app.put("/updateMech",authMiddleware,  async (req, res) => {
  try {
    const currentUser = await user.findOne({user_id: req.user.id})
    const updatedMech = await mechanic.findOneAndUpdate({ mechId: currentUser.MechId }, req.body, { new: true });
    if (!updatedMech) {
      return res.status(404).json({ message: "Error updating mech" });
    }
    res.json(updatedMech);
  }
  catch (e) {
    res.status(400).json({ message: "Error in updating" , details: e.message})
  }
})

//Return the User's Role
app.get("/UserRole", authMiddleware, async (req, res) => {

  try {
    return res.json(req.user.role);
  }
  catch (e) { res.status(500).json({ message: "Errors", details: e.message }) }
})

//Get User's Mechanic Information
app.get("/UserMech", authMiddleware, async (req, res) => {

  try {
    const userMech = await user.findOne({ user_id: req.user.id })
    const Mechuser = await mechanic.findOne({ mechId: userMech.MechId })
    return res.status(200).json(Mechuser)
  }
  catch (e) { res.status(500).json({ message: "User probably isnt a mechanic", details: e.message }) }
})

// Routes
app.post("/registerUser", async (req, res) => {
  try {
    const { name, email, password, role, license, zipCode } = req.body

    const doesExist = await user.findOne({ email });


    if (doesExist) {
      return res.status(400).json({ message: "Email already in use" })
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user_id = 1 + Date.now()

    const newUser = new user({ name, password: hashedPassword, email, role, user_id, license, zipCode })
    await newUser.save()

    const token = jwt.sign(
      {
        id: user_id,
        name: name,
        email: email,
        role: role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "5h" }
    );

    res.status(200).json({ message: "User Created", token })
  }
  catch (e) {
    res.status(500).json({ error: "error adding the car", details: e.message });
  }

})

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const person = await user.findOne({ email: { $regex: `^${email.trim()}$`, $options: "i" } });

    if (!person) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, person.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Password doesn't match" });
    }

    const token = jwt.sign(
      {
        id: person.user_id,
        name: person.name,
        email: person.email,
        role: person.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "5h" }
    );

    return res.status(200).json({ message: "Login successful", token });
  } catch (e) {
    res.status(500).json({ message: "Server error" });
  }
});

// Start server
app.listen(process.env.PORT, () => {
  console.log(`Server running at http://localhost:${process.env.PORT}`);
});



