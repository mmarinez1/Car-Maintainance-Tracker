
import { login } from "../api/DataService";
import { Grid, FormControl, TextField, Button, Alert } from "@mui/material";
import { useState } from "react";
function IsUser() {

  const [FormData, setFormData] = useState({
    email: "",
    password: "",
  })

  const [alert, setAlert] = useState({
    show: false,
    severity: "success", // "success" | "error" | "warning" | "info"
    message: ""
  });

  const updateForm = (key, value) => {

    setFormData((prevData) => ({
      ...prevData,
      [key]: value
    }))
  }
  const callLog = async () => {
    console.log(FormData)
    try {
      const res = await login(FormData);

      if (res.status === 200) {
        window.location.href = "/"
      }
      else {
        setAlert({show:true, severity:"error", message:"Email or Password is incorrect"})
      }
     }

    catch (e) {
      setAlert({
        show: true,
        severity: "error",
        message: "Login failed. Try again."
      });
    }
  };
  return (
    <Grid
      item
      xs={12}
      md={5}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1rem",
        background: "linear-gradient(180deg, #F9F295, #B88A44)",
        padding: "2rem",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h1>Login</h1>
      {alert.show && (
        <Alert
          severity={alert.severity}
          onClose={() => setAlert({ ...alert, show: false })}
        >
          {alert.message}
        </Alert>
      )}

      <FormControl fullWidth>
        <TextField
          type="email"
          label="Email"
          value={FormData.email}
          onChange={(e) => updateForm("email", e.target.value)}
        />
      </FormControl>

      <FormControl fullWidth>
        <TextField
          type="password"
          label="Password"
          value={FormData.password}
          onChange={(e) => updateForm("password", e.target.value)}
        />
      </FormControl>


      <Button variant="contained" onClick={callLog}>
        Log in
      </Button>
    </Grid>
  )
}
export default IsUser;