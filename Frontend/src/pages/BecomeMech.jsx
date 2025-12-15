import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Box,
  Rating,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

import { AddMechanic, UpdateMechanic, DeleteMechanic } from "../api/DataService";

export default function MechanicForm({ mode = "create", initialData = null }) {
  const [Service, setServices] = useState([{ name: "", price: "" }]);
  const [formData, setFormData] = useState({
    rating: "",
    location: "",
    StoreName: "",
    StoreLink: "",
    OpenHours: "",
  });

  // ------------------------------
  // Populate form when editing
  // ------------------------------
  useEffect(() => {
    if (mode === "edit" && initialData) {
      setFormData({
        rating: initialData.rating || "",
        location: initialData.location || "",
        StoreName: initialData.StoreName || "",
        StoreLink: initialData.StoreLink || "",
        OpenHours: initialData.OpenHours || "",
      });

      setServices(initialData.Service || [{ name: "", price: "" }]);
    }
  }, [mode, initialData]);

  const updateService = (index, field, value) => {
    const updated = [...Service];
    updated[index][field] = value;
    setServices(updated);
  };

  const addService = () => {
    setServices([...Service, { name: "", price: "" }]);
  };

  const removeService = (index) => {
    setServices(Service.filter((_, i) => i !== index));
  };

  const deleteMechanic = async () => {
      await DeleteMechanic()
      window.location.href = "/mech"
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...formData, Service };

    try {
      if (mode === "edit") {
        const res =await UpdateMechanic(payload);
              if (res.status === 200){window.location.href = "/mech";}
      } else {
        const res = await AddMechanic(payload);
              if (res.status === 201){window.location.href = "/mech";}
      }

    } catch (e) {
      console.error(e);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f3f3f3", p: 3 }}>
      <Card sx={{ width: "100%", maxWidth: 700, borderRadius: 4, boxShadow: 4 }}>
        <CardContent>
          <Typography variant="h4" fontWeight={700} textAlign="center" mb={3}>
            {mode === "edit" ? "Edit Mechanic Profile" : "Mechanic Registration"}
          </Typography>
          <center>
          <Button
  variant="contained"
  color="error"
  onClick={() => {
    if (window.confirm("Are you sure you want to delete your mechanic page? This cannot be undone.")) {
      deleteMechanic(); // call your API function
    }
  }}
>
  Delete Mechanic Page
</Button>
</center>

          <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>

            {/* Rating */}
            <Typography component="legend">Store Rating</Typography>
            <Rating
              value={formData.rating}
              onChange={(e, newValue) =>
                setFormData({ ...formData, rating: newValue })
              }
            />

            {/* Location */}
            <TextField
              label="Location"
              required
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              fullWidth
            />

            {/* Store Name */}
            <TextField
              label="Store Name"
              required
              value={formData.StoreName}
              onChange={(e) =>
                setFormData({ ...formData, StoreName: e.target.value })
              }
              fullWidth
            />

            {/* Store Link */}
            <TextField
              label="Store Link (optional)"
              value={formData.StoreLink}
              onChange={(e) =>
                setFormData({ ...formData, StoreLink: e.target.value })
              }
              fullWidth
            />

            {/* Open Hours */}
            <TextField
              label="Open Hours (e.g. 9 AM - 5 PM)"
              required
              value={formData.OpenHours}
              onChange={(e) =>
                setFormData({ ...formData, OpenHours: e.target.value })
              }
              fullWidth
            />

            {/* Services */}
            <Box>
              <Typography variant="h5" fontWeight={700} mb={1}>
                Services
              </Typography>

              {Service.map((service, index) => (
                <Card key={index} sx={{ p: 2, mb: 2, borderRadius: 3, background: "#fafafa" }}>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

                    <TextField
                      label="Service Name"
                      required
                      value={service.name}
                      onChange={(e) =>
                        updateService(index, "name", e.target.value)
                      }
                      fullWidth
                    />

                    <TextField
                      label="Price ($)"
                      type="number"
                      required
                      value={service.price}
                      onChange={(e) =>
                        updateService(index, "price", e.target.value)
                      }
                      fullWidth
                    />

                    <Button
                      variant="contained"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => removeService(index)}
                    >
                      Remove Service
                    </Button>
                  </Box>
                </Card>
              ))}

              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={addService}
                sx={{ mt: 1 }}
              >
                Add Service
              </Button>
            </Box>

            {/* Submit */}
            <Button
              type="submit"
              variant="contained"
              color={mode === "edit" ? "warning" : "success"}
              sx={{ py: 1.5, borderRadius: 3, fontSize: 18 }}
            >
              {mode === "edit" ? "Save Changes" : "Submit Mechanic"}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
