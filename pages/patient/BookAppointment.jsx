import React, { useState } from "react";
import {
  Container, Paper, Typography, TextField, Button,
  Box, Alert, CircularProgress, MenuItem, Select, FormControl
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api";

const TIME_SLOTS = [
  "09:00-09:30", "09:30-10:00", "10:00-10:30",
  "10:30-11:00", "11:00-11:30", "11:30-12:00",
  "14:00-14:30", "14:30-15:00", "15:00-15:30"
];

const BookAppointment = () => {
  const [formState, setFormState] = useState({
    appointmentDate: "",
    timeSlot: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormState({
      ...formState,
      [name]: value
    });
  };

  const submit = async () => {
    if (!formState.appointmentDate || !formState.timeSlot) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    setErrorMsg("");
    setIsLoading(true);

    try {
      const payload = { ...formState };
      await api.post("/appointments", payload);

      navigate("/patient");
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        "Booking failed. Please try again.";

      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper
        elevation={0}
        sx={{ p: 4, borderRadius: 3, border: "1px solid #eee" }}
      >
        <Typography variant="h5" fontWeight="700" mb={2}>
          Book Appointment
        </Typography>

        {errorMsg && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {errorMsg}
          </Alert>
        )}

        <Box mb={3}>
          <Typography variant="body2" fontWeight="600" mb={1}>
            Date
          </Typography>

          <TextField
            fullWidth
            name="appointmentDate"
            type="date"
            required
            value={formState.appointmentDate}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            inputProps={{
              min: new Date().toISOString().split("T")[0]
            }}
          />
        </Box>

        <Box mb={4}>
          <Typography variant="body2" fontWeight="600" mb={1}>
            Time Preference
          </Typography>

          <FormControl fullWidth>
            <Select
              name="timeSlot"
              value={formState.timeSlot}
              onChange={handleChange}
              displayEmpty
            >
              <MenuItem value="" disabled>
                Select a time slot
              </MenuItem>

              {TIME_SLOTS.map((slot, i) => {
                return (
                  <MenuItem key={i} value={slot}>
                    {slot}
                  </MenuItem>
                );
              })}
            </Select>
          </FormControl>
        </Box>

        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            fullWidth
            onClick={() => navigate("/patient")}
            sx={{ borderRadius: 2, textTransform: "none" }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            fullWidth
            disabled={isLoading}
            onClick={submit}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              boxShadow: "none"
            }}
          >
            {isLoading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Confirm"
            )}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default BookAppointment;