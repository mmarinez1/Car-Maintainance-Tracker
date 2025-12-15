import {  useEffect, useState } from "react";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

import MechanicForm from "./BecomeMech";
import { useLocation } from "react-router";
import { getUserMech, getSharedVehicles, Cars } from "../api/DataService";
import AddMechButton from "../Components/AddMechButton";
import CarCard from "../Components/CarCard";
import { Box, Grid, Typography } from "@mui/material";

// Example car parts
const carParts = [
  { id: 1, name: "Tire", image: "data:image/webp;base64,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" },
  { id: 2, name: "Engine", image: "https://th.bing.com/th/id/OIP.0FBfvDZEgq8QEL7NwjQnrQHaF7?w=195&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 3, name: "Brake Pads", image: "https://th.bing.com/th/id/OIP.4xertwyfQGLIe829OH6-vQHaHa?w=178&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 4, name: "Headlights", image: "https://th.bing.com/th/id/OIP.k-MBzfRfGku5tVJ7J5Z-VgHaGC?w=234&h=191&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
];

export default function Store() {
  const location = useLocation();
  const [fetchedMechanicData, getIt] = useState("")
  const [cars, setCars] = useState([]);

    const fetchCars = async () => {
      try {
        const res = await getSharedVehicles();
        console.log(res);
        setCars(Array.isArray(res) ? res : []); // <-- enforce array
      } catch (e) {
        console.log("Something went wrong", e);
        setCars([]); // fallback to empty array
      }
    };

    useEffect(()=> {
      fetchCars()
    },[])

  const role = location.state?.role;

  const getMechDetails = async () => {
    try {
      const res = await getUserMech()

      if (res.status === 200){
        getIt(res.data)
      }
    }
    catch(e) {}
  }

  const getRandomPrice = () => {
    return (Math.random() * 500 + 50).toFixed(2); // Price between $50 and $550
  };

  useEffect(()=> {
    getMechDetails()
  }, [])
  return (
  <>
    {role ? (
      <MechanicForm
  mode="edit"
  initialData={fetchedMechanicData}
/>
    ) : (
      <div style={{ padding: "20px", fontFamily: "Arial", color: "white" }}>
        {/* Shopping cart icon */}
        <div style={{ top: 20, right: 20, cursor: "pointer" }}>
          <ShoppingCartIcon />
        </div>

        <h1>Car Parts Store</h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "20px",
          }}
        >
          {carParts.map((part) => {
            const price = getRandomPrice();
            return (
              <div
                key={part.id}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "10px",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                <img src={part.image} alt={part.name} style={{ width: "100%" }} />
                <h3>{part.name}</h3>
                <p>${price}</p>

                <button
                  style={{
                    padding: "5px 10px",
                    border: "none",
                    borderRadius: "5px",
                    backgroundColor: "#007bff",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Add to Cart
                </button>
              </div>
            );
          })}
        </div>
        <hr></hr>
{cars.length >= 0 ? (
<Box
  sx={{
    backgroundColor: "#f5f5f5", // light gray background
    padding: 4,               // padding around the grid
    borderRadius: 2,           // rounded corners
    boxShadow: 3,              // subtle shadow
    minHeight: "100vh",        // optional: full viewport height
  }}
>
  <Grid container spacing={4}>
    {cars.map((car, index) => (
      <Grid item xs={12} sm={6} md={4} lg={3} key={car.CarId || index}>
        <CarCard car={car} />
      </Grid>
    ))}
  </Grid>
</Box>
) : (
  <Box textAlign="center">
    <AddMechButton />
    <Typography>Or No Vehicles Have Been Shared With You Yet</Typography>
  </Box>
)}

      </div>
    )}
  </>
);}
