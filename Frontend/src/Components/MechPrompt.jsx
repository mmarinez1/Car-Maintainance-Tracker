import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button
} from "@mui/material";

export default function MechanicPrompt() {
  const [open, setOpen] = useState(true); // dialog opens automatically


  const handleYes = () => {
    setOpen(false);
    window.location.href = "/Mechanic-Registration"
  };

  const handleNo = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onClose={handleNo}>
      <DialogTitle>Become a Mechanic?</DialogTitle>

      <DialogContent>
        <DialogContentText>
          Would you like to register as a mechanic?
        </DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleNo} color="inherit">
          No
        </Button>
        <Button onClick={handleYes} variant="contained" color="primary">
          Yes
        </Button>
      </DialogActions>
    </Dialog>
  );
}
