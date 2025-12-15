import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Rating,
  IconButton,
  Collapse,
  CardActions,
  Button,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Favorite as FavoriteIcon } from "@mui/icons-material"

export default function MechCard({ company, location, rating, link, services, adFavs, isFavorited, onFavoriteToggle }) {
  const [expanded, setExpanded] = useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (

    <Paper
      sx={{
        p: 2,
        width: "750px",
        mx: "auto",
        mb: 2,
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(to bottom, #638bd5ff, #165eb1ff)",
        borderRadius: 2,
        color: "white",
      }}
    >
      {/* Top Row */}

      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {/* Left Column */}
        <Box>
          <Typography variant="h5" sx={{ color: "pink" }}>{company}</Typography>
          <Typography variant="subtitle1" sx={{ color: "purple" }}>{location}</Typography>
          {adFavs ? 
            (< IconButton onClick={onFavoriteToggle}>
          <FavoriteIcon sx={{ color: isFavorited ? "red" : "gray" }} />
        </IconButton>): null }
      </Box>

      {/* Right Column */}
      <Box sx={{ textAlign: "right" }}>
        <Rating name="read-only" value={rating} readOnly />
        <br></br>
        <Button
  variant="contained"
  color="primary"
  onClick={() => window.location.href = link}
>
  Store Page
</Button>
      </Box>
    </Box>

      {/* Expand Button */ }
      <div style={{color: "black", textAlign:"center", fontSize:"20px"}}>Services</div>
      <CardActions disableSpacing sx={{ justifyContent: "center" }}>
        <IconButton
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="show services"
          sx={{
            transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.3s",
            color: "white",
          }}
        >
          <ExpandMoreIcon />
        </IconButton>
      </CardActions>

  {/* Expanded Services Section */ }
  <Collapse in={expanded} timeout="auto" unmountOnExit>
    <Box sx={{ mt: 2, px: 1 }}>
      {services && services.length > 0 ? (
        services.map((service, index) => (
          <Box key={index} sx={{ mb: 1, p: 1, backgroundColor: "#444", borderRadius: 1 }}>
            <Typography>
              {service.name} - ${service.price?.toFixed(2) ?? "0.00"}
            </Typography>
          </Box>
        ))
      ) : (
        <Typography>No services available.</Typography>
      )}
    </Box>
  </Collapse>
    </Paper >
  );
}
