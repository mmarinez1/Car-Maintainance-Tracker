
import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardMedia,
  CardActions,
  CardContent,
  IconButton,
  Typography,
  Collapse
} from "@mui/material";
import { Favorite as FavoriteIcon, Share as ShareIcon, MoreVert as MoreVertIcon, ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import MoreMenu from "./AddonMenu";

// ExpandMore styled component (like your original)
const ExpandMore = styled((props) => {
  const { expand, ...other } = props; // remove expand so it doesn't reach DOM
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
  marginLeft: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
}));

export default function CarCardMock() {
  const [expanded, setExpanded] = useState(false);
  const handleExpandClick = () => setExpanded(!expanded);
  const [favorited, setFavorited] = React.useState(false);

    const toggleFavorite = () => {
    setFavorited(!favorited);
    console.log(favorited ? "Removed from favorites" : "Added to favorites");
  };

  // Mock car object
  const car = {
    make: "Toyota",
    modal: "Rav 4",
    year: "2024",
    insurance: "State Farm Full Coverage",
    mileage: "25,000 miles",
    parts: [
      { battery: "Good", tires: "New", engine: "OK", brakes: "Worn", carWashed: "Yes" }
    ],
    fluids: [
      { oil: "Full", windshield: "Low", powerSteering: "OK", coolant: "Full" }
    ]
  };

 return (
    <Card sx={{ maxWidth: 345, marginBottom: 2 }}>
      <CardHeader
        action={
          <MoreMenu/>
        }
        title={`Example: ${car.make} ${car.modal}`}
        subheader={`Insurance: ${car.insurance} | Mileage: ${car.mileage}`}
      />

      <CardMedia
        component="img"
        height="194"
        image="/GMC Terrain.png"
        alt="Car Image"
      />

      <CardActions disableSpacing>
        <IconButton aria-label="add to favorites" onClick={toggleFavorite}>
          <FavoriteIcon
            sx={{
              cursor: "pointer",
              color: favorited ? "red" : "gray" // <--- dynamic color
            }}
          />
        </IconButton>

        <IconButton aria-label="share">
          <ShareIcon />
        </IconButton>
              
        <ExpandMore
          expand={expanded}
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="show more"
        >
          
          <ExpandMoreIcon />
        </ExpandMore>
      </CardActions>

      <Collapse in={expanded} timeout="auto" unmountOnExit>
<CardContent>
          <Typography variant="h6" gutterBottom>
            Parts
          </Typography>
          {car.parts.length === 0 ? (
            <Typography>No parts info available.</Typography>
          ) : (
            car.parts.map((part, idx) => (
              <div key={idx} style={{ marginBottom: 8 }}>
                <Typography>Battery: {part.battery}</Typography>
                <Typography>Tires: {part.tires}</Typography>
                <Typography>Engine: {part.engine}</Typography>
                <Typography>Brakes: {part.brakes}</Typography>
                <Typography>Car Washed: {part.carWashed}</Typography>
              </div>
            ))
          )}

          <Typography variant="h6" gutterBottom sx={{ marginTop: 2 }}>
            Fluids
          </Typography>
          {car.fluids.length === 0 ? (
            <Typography>No fluids info available.</Typography>
          ) : (
            car.fluids.map((fluid, idx) => (
              <div key={idx} style={{ marginBottom: 8 }}>
                <Typography>Oil: {fluid.oil}</Typography>
                <Typography>Windshield: {fluid.windshield}</Typography>
                <Typography>Power Steering: {fluid.powerSteering}</Typography>
                <Typography>Coolant: {fluid.coolant}</Typography>
              </div>
            ))
          )}
        </CardContent>
      </Collapse>
    </Card>
  );
}
