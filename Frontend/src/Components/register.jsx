import { registration } from "../api/DataService";
import { Grid, FormControl, TextField, Button, Alert } from "@mui/material";
import { useState } from "react";

function IsntUser() {
  const [alert, setAlert] = useState({
    show: false,
    severity: "success",
    message: "",
  });

  const [FormData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Not Mechanic",
    zipCode: "",
    license: {
      id: "",
      expiration: "",
    },
  });

  // Helper to update form data (supports nested objects)
  const updateForm = (key, value, nestedKey = null) => {
    if (nestedKey) {
      setFormData((prev) => ({
        ...prev,
        [key]: {
          ...prev[key],
          [nestedKey]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [key]: value,
      }));
    }
  };

  // Validation helpers
  const EmailRequirement = () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(FormData.email);
  const FullNameRequirement = () => /^[A-Za-z]{2,}(?: [A-Za-z]{2,})+$/.test(FormData.name);

  const PasswordRequirements = (require) => {
    const pwd = FormData.password;
    if (require === "length") return pwd.length >= 8;
    if (require === "upper") return /[A-Z]/.test(pwd);
    if (require === "lower") return /[a-z]/.test(pwd);
    if (require === "num") return /[0-9]/.test(pwd);
    if (require === "spec") return /[!@#$%^&*(),.?":{}|<>]/.test(pwd);
  };

  const ZipCodeRequirement = () => /^\d{5}$/.test(FormData.zipCode); // 5-digit zip code
  const LicenseRequirement = () => FormData.license.id && FormData.license.expiration;

  const isValid = () => {
    return (
      EmailRequirement() &&
      FullNameRequirement() &&
      PasswordRequirements("length") &&
      PasswordRequirements("upper") &&
      PasswordRequirements("lower") &&
      PasswordRequirements("num") &&
      PasswordRequirements("spec") &&
      ZipCodeRequirement() &&
      LicenseRequirement()
    );
  };

  const callReg = async () => {
    try {
      const res = await registration(FormData);
      if (res.status === 200) {
        window.location.href = "/";
      }
    } catch (e) {
      setAlert({
        show: true,
        severity: "error",
        message: "Registration failed. Try again.",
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
        background: "linear-gradient(180deg, #E3E3E3, #A8A9AD)",
        padding: "2rem",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h1>Sign Up</h1>

      {alert.show ? (
        <Alert
          severity={alert.severity}
          onClose={() => setAlert({ ...alert, show: false })}
          sx={{ width: "100%" }}
        >
          {alert.message}
        </Alert>
      ) : (
        <div style={{ height: "56px", width: "100%" }} />
      )}

      {/* Name */}
      <FormControl fullWidth>
        <TextField
          label="Full Name"
          value={FormData.name}
          onChange={(e) => updateForm("name", e.target.value)}
          helperText={
            <div style={{ color: FullNameRequirement() ? "green" : "red" }}>
              Full name must contain at least 2 words, each with 2+ letters
            </div>
          }
        />
      </FormControl>

      {/* Email */}
      <FormControl fullWidth>
        <TextField
          type="email"
          label="Email"
          value={FormData.email}
          onChange={(e) => updateForm("email", e.target.value)}
          helperText={
            <div style={{ color: EmailRequirement() ? "green" : "red" }}>
              Must be a valid email (example: name@example.com)
            </div>
          }
        />
      </FormControl>

      {/* Password */}
      <FormControl fullWidth>
        <TextField
          type="password"
          label="Password"
          value={FormData.password}
          onChange={(e) => updateForm("password", e.target.value)}
          helperText={
            <div>
              <div style={{ color: PasswordRequirements("length") ? "green" : "red" }}>
                At least 8 characters
              </div>
              <div style={{ color: PasswordRequirements("upper") ? "green" : "red" }}>
                At least one uppercase letter
              </div>
              <div style={{ color: PasswordRequirements("lower") ? "green" : "red" }}>
                At least one lowercase letter
              </div>
              <div style={{ color: PasswordRequirements("num") ? "green" : "red" }}>
                At least one number
              </div>
              <div style={{ color: PasswordRequirements("spec") ? "green" : "red" }}>
                At least one special character
              </div>
            </div>
          }
        />
      </FormControl>

      {/* Zip Code */}
      <FormControl fullWidth>
        <TextField
          type="number"
          label="Zip Code"
          value={FormData.zipCode}
          onChange={(e) => updateForm("zipCode", e.target.value)}
          helperText={
            <div style={{ color: ZipCodeRequirement() ? "green" : "red" }}>
              Must be a 5-digit zip code
            </div>
          }
        />
      </FormControl>

      {/* License */}
      <FormControl fullWidth>
        <TextField
          type="number"
          label="License ID"
          value={FormData.license.id}
          onChange={(e) => updateForm("license", e.target.value, "id")}
          helperText={
            <div style={{ color: FormData.license.id ? "green" : "red" }}>
              Enter your license number
            </div>
          }
          sx={{ mb: 2 }}
        />
        
        <TextField
          type="date"
          label="License Expiration"
          value={FormData.license.expiration}
          onChange={(e) => updateForm("license", e.target.value, "expiration")}
          InputLabelProps={{ shrink: true }} 
          helperText={
            <div style={{ color: FormData.license.expiration ? "green" : "red" }}>
              Select license expiration date
            </div>
          }
        />
      </FormControl>

      <Button variant="contained" disabled={!isValid()} onClick={callReg}>
        Sign Up
      </Button>
    </Grid>
  );
}

export default IsntUser;
