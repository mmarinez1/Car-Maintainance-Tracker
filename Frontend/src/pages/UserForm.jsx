import { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
  Grid,
  Divider,
} from "@mui/material";
import { userInfo, SaveUser } from "../api/DataService";

export default function AccountSettingsPage() {
  const [form, setForm] = useState({
    email: "",
    name: "",
    zipCode: "",
    license: [{ id: "", expiration: "" }],
  });


const getUserData = async () => {
  try {
    const res = await userInfo();
    const data = res.data;
    console.log(data)

    setForm({
      email: data.email || "",
      name: data.name || "",
      zipCode: data.zipCode || "",
      license: Array.isArray(data.license) && data.license.length
        ? data.license
        : [{ id: "", expiration: "" }],
    });
  } catch (error) {
    console.error("Failed to load user data", error);
  }
};


  const onSave = async (payload) => {
    try{
    const res = await SaveUser(payload)
    console.log(res)

    if (res.status === 200){
      window.location.href = "/"
    }

    else {
      alert("Something went wrong")
    }
    }
    catch(e) {console.log(e)}
  }
  useEffect(() => {
    getUserData();
  }, []);

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleLicenseChange = (index, field, value) => {
    const updated = [...form.license];
    updated[index][field] = value;
    setForm({ ...form, license: updated });
  };

  return (
    <Box
      className="min-h-screen flex justify-center items-start p-6"
      sx={{
        background: "linear-gradient(to bottom right, #eef2ff, #f8fafc)",
      }}
    >
      <Card
        className="w-full max-w-3xl rounded-3xl shadow-2xl"
        sx={{ borderRadius: "24px" }}
      >
        <CardContent className="space-y-8 p-8">

          {/* Title */}
          <Typography
            variant="h4"
            className="font-bold text-center"
            sx={{ color: "#1e293b" }}
          >
            Account Settings
          </Typography>

          <Divider />

          {/* MAIN ACCOUNT INFO */}
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                variant="outlined"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Name"
                variant="outlined"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Zip Code"
                variant="outlined"
                value={form.zipCode}
                onChange={(e) => handleChange("zipCode", e.target.value)}
              />
            </Grid>
          </Grid>

          {/* ---------------------- */}
          {/* LICENSES SECTION BELOW */}
          {/* ---------------------- */}
            <hr></hr>
          <Typography
            variant="h5"
            className="font-semibold"
            sx={{ color: "#334155" }}
          >
            Licenses
          </Typography>

          {form.license.map((lic, i) => (
            <Box
              key={i}
              className="mb-4 p-4 rounded-2xl shadow-md"
              sx={{ backgroundColor: "#f1f5f9" }}
            >
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="License ID"
                    variant="outlined"
                    value={lic.id}
                    onChange={(e) =>
                      handleLicenseChange(i, "id", e.target.value)
                    }
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Expiration Date"
                    variant="outlined"
                    value={lic.expiration}
                    onChange={(e) =>
                      handleLicenseChange(i, "expiration", e.target.value)
                    }
                  />
                </Grid>
              </Grid>
            </Box>
          ))}



          {/* SAVE BUTTON */}
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={() => onSave(form)}
            sx={{
              marginTop: 2,
              paddingY: 1.5,
              borderRadius: "14px",
              backgroundColor: "#3b82f6",
            }}
          >
            Save Changes
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
