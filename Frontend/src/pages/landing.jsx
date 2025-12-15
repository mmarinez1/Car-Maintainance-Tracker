import { useState } from "react";
import { Grid } from "@mui/material";
import IsUser from "../Components/login";
import IsntUser from "../Components/register";

function Landing() {
  const [user, SetUser] = useState(false);

  return (
    <div style={{ backgroundColor: "pink", height: "100%", width: "100vw" }}>
      <Grid
        container
        direction="column"
        justifyContent="center"
        alignItems="center"
        sx={{
          height: "100%",
          width: "100%",
          textAlign: "center",
        }}
      >
        <Grid item>
          {user ? <IsUser /> : <IsntUser />}
        </Grid>

        <Grid item sx={{ marginTop: "2rem" }}>
          <button
            onClick={() => SetUser(!user)}
            style={{
              borderRadius: "8px",
              border: "none",
              background: "white", // remove background
              color: "#1976d2",
              cursor: "pointer",
              fontSize: "2rem",
            }}
          >
            {user ? "Not a User?" : "Already a User?"}
          </button>
        </Grid>
      </Grid>
    </div>
  );
}

export default Landing;
