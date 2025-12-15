import { useEffect, useState } from "react";
import { Cars } from "../api/DataService";
import CarCard from "../Components/CarCard";
import CarCardMock from "../Components/MockCarCard";
import MechanicPrompt from "../Components/MechPrompt";
import FormDialog from "../Components/FormDialog";
import { Box, Button, Grid } from "@mui/material";
import RefreshIcon from '@mui/icons-material/Refresh';


function Home() {
  const [cars, setCars] = useState([]);
  const [popup, ShowPopup] = useState(false);
  const [addOpen, setAddOpen] = useState(false);


  const handleRefresh = () => {
    window.location.href = "/"
  }

  const fetchCars = async () => {
    try {
      const res = await Cars();
      console.log(res);
      setCars(Array.isArray(res) ? res : []); // <-- enforce array
    } catch (e) {
      console.log("Something went wrong", e);
      setCars([]); // fallback to empty array
    }
  };



  useEffect(() => {
    const hasSeen = localStorage.getItem("welcomePopupSeen");
    fetchCars();

    if (!hasSeen) {
      ShowPopup(true);
      localStorage.setItem("welcomePopupSeen", true);
    }


  }, []); // remove [token] dependency




  return (
    <div>

      {popup ? <MechanicPrompt /> : null}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2 }}>
        <Button variant="contained" onClick={() => setAddOpen(true)}>
          Add Car
        </Button>

        <FormDialog open={addOpen} onClose={() => setAddOpen(false)} />

        <RefreshIcon
          sx={{
            fontSize: 36,
            color: "#fff",
            cursor: "pointer"
          }}
          onClick={handleRefresh}
        />
      </Box>

      <hr />
      {(cars?.length ?? 0) === 0 ? (
        <CarCardMock />
      ) : (
        <Grid container spacing={2}>
          {cars.map((car, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={car.CarId || index}>
              <CarCard car={car} />
            </Grid>
          ))}
        </Grid>

      )}
    </div>
  );
}

export default Home;
