import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container, Paper, Typography, Box, Grid,
  Divider, CircularProgress, Button, Alert, Chip
} from "@mui/material";
import { api } from "../../services/api";

const statusColorMap = (status) => {
  if (status === "done") return "success";
  if (status === "in_progress") return "primary";
  if (status === "skipped") return "error";
  return "warning";
};

const AppointmentDetails = () => {
  const params = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchData = useCallback(async () => {
    try {
      const res = await api.get(`/appointments/${params.id}`);
      setData(res?.data);
    } catch (err) {
      console.error("failed to fetch", err);
      setErrorMsg("Failed to load appointment details.");
    } finally {
      setIsLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress size={38} thickness={4} />
      </Box>
    );
  }

  if (errorMsg || !data) {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="error">
          {errorMsg ? errorMsg : "Appointment not found."}
        </Alert>
      </Container>
    );
  }

  const queueInfo = data.queueEntry || {};
  const token = queueInfo.tokenNumber ?? "---";
  const queueStatus = queueInfo.status || "waiting";

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Button
        onClick={() => navigate(-1)}
        sx={{ mb: 3, textTransform: "none" }}
      >
        ← Back to Dashboard
      </Button>

      <Paper
        elevation={0}
        sx={{
          padding: 4,
          borderRadius: 3,
          border: "1px solid #eee"
        }}
      >
        <Typography variant="h5" fontWeight="700" mb={4}>
          Appointment Info
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Typography
              variant="caption"
              color="text.secondary"
              fontWeight="600"
              sx={{ textTransform: "uppercase" }}
            >
              Scheduled Time
            </Typography>

            <Typography variant="h6" fontWeight="500" mt={0.5}>
              {data.appointmentDate} · {data.timeSlot}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={12}>
            <Typography
              variant="caption"
              color="text.secondary"
              fontWeight="600"
              sx={{ textTransform: "uppercase" }}
            >
              Queue Position
            </Typography>

            <Box display="flex" alignItems="center" gap={2} mt={1}>
              <Typography variant="h3" fontWeight="800" color="primary">
                #{token}
              </Typography>

              <Chip
                label={queueStatus}
                color={statusColorMap(queueStatus)}
                size="small"
              />
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={6}>
            <Typography
              variant="caption"
              color="text.secondary"
              fontWeight="600"
              sx={{ textTransform: "uppercase" }}
            >
              Appointment Status
            </Typography>

            <Typography variant="body1" fontWeight="500" mt={0.5}>
              {data.status || "—"}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography
              variant="caption"
              color="text.secondary"
              fontWeight="600"
              sx={{ textTransform: "uppercase" }}
            >
              Clinic
            </Typography>

            <Typography variant="body1" fontWeight="500" mt={0.5}>
              #{data.clinicId || "—"}
            </Typography>
          </Grid>
        </Grid>

        <Box mt={5}>
          <Typography variant="body2" color="text.secondary" align="center">
            Please be at the clinic 15 minutes before your time slot.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default AppointmentDetails;