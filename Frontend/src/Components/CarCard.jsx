import {
  Card,
  CardHeader,
  CardMedia,
  CardActions,
  CardContent,
  IconButton,
  Typography,
  Collapse,
  Menu,
  MenuItem
} from "@mui/material";

import {
  Favorite as FavoriteIcon,
  Share as ShareIcon,
  MoreVert as MoreVertIcon,
  ExpandMore as ExpandMoreIcon,
} from "@mui/icons-material";

import { styled } from "@mui/material/styles";
import MoreMenu from "./AddonMenu";
import { useEffect, useState } from "react";
import { getFavMechs, ShareToMech } from "../api/DataService";


// Animated expand button
const ExpandMore = styled(IconButton, {
  shouldForwardProp: (prop) => prop !== "expand",
})(({ theme, expand }) => ({
  transform: !expand ? "rotate(0deg)" : "rotate(180deg)",
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
}));


export default function CarCard({ car }) {
  const [expanded, setExpanded] = useState(false);
  const [favorited, setFavorited] = useState(false);
  const [favoriteMechs, setFavMech] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const LIFESPANS = {
    battery: 1095,
    tires: 1460,
    engine: 1825,
    brakes: 730,
    carWashed: 30,
    oil: 180,
    windshield: 180,
    powerSteering: 365,
    coolant: 730,
  };

  const getStatus = (value, lifespanDays) => {
    if (!value) return "Not Given";
    const date = new Date(value);
    if (isNaN(date)) return "Not Given";

    const diffDays = Math.floor((Date.now() - date) / (1000 * 60 * 60 * 24));

    if (diffDays < lifespanDays * 0.2) return "Brand New";
    if (diffDays < lifespanDays * 0.5) return "Good";
    if (diffDays < lifespanDays * 0.8) return "Needs Repair Soon";
    return "Get a Mechanic";
  };


  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const toggleFavorite = () => {
    setFavorited((prev) => !prev);
    console.log(favorited ? "Removed from favorites" : "Added to favorites");
  };


  // 🔥 Fetch favorite mechanics for sharing
  const ShareToMechs = async () => {
    try {
      const res = await getFavMechs();

      // Handles both:
      // res.data.mechanics
      // res.mechanics
      const mechanics =
        res?.mechanics ||
        res?.data?.mechanics ||
        [];
      console.log(mechanics)
      if (!Array.isArray(mechanics)) {
        setFavMech([]);
        return;
      }

      setFavMech(mechanics);
    } catch (e) {
      console.log("Error fetching favorite mechanics:", e);
      setFavMech([]);
    }
  };


  // 🔥 Share car to selected mechanic
  const ShareIt = async (mechId) => {
    try {
      const payload = {
        mechId: mechId,
        carId: car.CarId || car._id, // support both formats
      };

      const res = await ShareToMech(payload);
      console.log("Share response:", res);
    } catch (e) {
      console.log("Share error:", e);
    }
  };


  useEffect(() => {
    setFavorited(car.favorited || false);
    ShareToMechs();
  }, []);



  return (
    <Card sx={{ maxWidth: 345, mb: 2, height: "100%", display: "flex", flexDirection: "column" }}>
      
      <CardHeader
        action={<MoreMenu car={car} />}
        title={`${car.make} ${car.model}`}
        subheader={`Insurance: ${car.insurance} | Mileage: ${car.mileage?.toLocaleString()} Miles`}
      />

      <CardMedia component="img" height="194" image="/GMC Terrain.png" alt="Car Image" />

      <CardActions disableSpacing>
        <IconButton aria-label="add to favorites" onClick={toggleFavorite}>
          <FavoriteIcon sx={{ cursor: "pointer", color: favorited ? "red" : "gray" }} />
        </IconButton>

        <IconButton aria-label="share" onClick={handleMenuOpen}>
          <ShareIcon />
        </IconButton>

        <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
          {favoriteMechs.map((mech) => (
            <MenuItem
              key={mech._id}
              onClick={() => {
                ShareIt(mech.mechId);
                handleMenuClose();
              }}
            >
              {mech.StoreName}
            </MenuItem>
          ))}
        </Menu>

        <ExpandMore expand={expanded} onClick={() => setExpanded(!expanded)}>
          <ExpandMoreIcon />
        </ExpandMore>
      </CardActions>


      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <CardContent>

          <Typography variant="h6">Parts</Typography>

          {car.parts.length === 0 ? (
            <Typography>No parts info available.</Typography>
          ) : (
            car.parts.map((part, idx) => (
              <div key={idx} style={{ marginBottom: 8 }}>
                <Typography>Battery: {getStatus(part.battery, LIFESPANS.battery)}</Typography>
                <Typography>Tires: {getStatus(part.tires, LIFESPANS.tires)}</Typography>
                <Typography>Engine: {getStatus(part.engine, LIFESPANS.engine)}</Typography>
                <Typography>Brakes: {getStatus(part.brakes, LIFESPANS.brakes)}</Typography>
                <Typography>Car Washed: {getStatus(part.carWashed, LIFESPANS.carWashed)}</Typography>
              </div>
            ))
          )}

          <Typography variant="h6" sx={{ mt: 2 }}>Fluids</Typography>

          {car.fluids.length === 0 ? (
            <Typography>No fluids info available.</Typography>
          ) : (
            car.fluids.map((fluid, idx) => (
              <div key={idx} style={{ marginBottom: 8 }}>
                <Typography>Oil: {getStatus(fluid.oil, LIFESPANS.oil)}</Typography>
                <Typography>Windshield: {getStatus(fluid.windshield, LIFESPANS.windshield)}</Typography>
                <Typography>Power Steering: {getStatus(fluid.powerSteering, LIFESPANS.powerSteering)}</Typography>
                <Typography>Coolant: {getStatus(fluid.coolant, LIFESPANS.coolant)}</Typography>
              </div>
            ))
          )}

        </CardContent>
      </Collapse>
    </Card>
  );
}
