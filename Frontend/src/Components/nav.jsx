import { Button } from "@mui/material"
import { Link } from "react-router"

function Nav ({to, label}) {

    return (
       <Button
      component={Link}
      to={to}
      sx={{
        color: "white",
        fontWeight: "bold",
        fontSize: "1.1rem",
        transition: "transform 0.2s ease, color 0.2s ease",
        "&:hover": {
          color: "#e0e0e0",
          transform: "scale(1.1)",
        },
      }}
    >
      {label}
    </Button>

    )
}

export default Nav