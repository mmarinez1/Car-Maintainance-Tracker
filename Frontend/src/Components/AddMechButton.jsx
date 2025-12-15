import { Button } from "@mui/material";

export default function AddMechButton() {
  return (
    <Button
      variant="contained"
      onClick={() => (window.location.href = "/Mechanic-Registration")}
      sx={{
        minWidth: 250, // ensures text stays on one line
        px: 4,
        py: 1.5,
        fontSize: "1rem",
        fontWeight: 600,
        borderRadius: "12px",
        textTransform: "none",
        boxShadow: 2,
        backgroundColor: "#1976d2",
        color: "#fff",
        "&:hover": {
          backgroundColor: "#1565c0",
          boxShadow: 4,
          transform: "translateY(-1px)",
        },
        transition: "all 0.2s ease",
      }}
    >
      Register Your Mechanic Shop
    </Button>
  );
}
