import { useState } from "react";
import { IconButton, Menu, MenuItem } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { DeleteCar } from "../api/DataService";
import FormDialog from "./FormDialog";

export default function MoreMenu({ car }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [edit, setEdit] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleUpdate = (car) => {
    setSelectedCar(car);
    setEdit(true); // open dialog
    console.log("Update car clicked:", car);
    handleCloseMenu(); // close menu only
  };

  const handleDelete = async (car) => {
    try {
      await DeleteCar({ CarId: car.CarId });
      console.log("Delete car clicked");
    } catch (e) {}
    handleCloseMenu();
  };

  return (
    <div>
      <IconButton aria-label="settings" onClick={handleClick}>
        <MoreVertIcon />
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleCloseMenu}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem onClick={() => handleUpdate(car)}>Update Car</MenuItem>
        <MenuItem onClick={() => handleDelete(car)}>Delete Car</MenuItem>
      </Menu>

      <FormDialog
        car={selectedCar}
        open={edit}
        onClose={() => setEdit(false)}
      />
    </div>
  );
}
