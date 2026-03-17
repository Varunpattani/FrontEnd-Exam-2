import React, { useEffect, useState, useCallback } from "react";
import {
  Grid, Paper, Typography, Box,
  CircularProgress, Alert, Divider
} from "@mui/material";
import api from "../../services/api";

const ClinicStats = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    setErr("");

    try {
      const res = await api.get("/admin/clinic");
      setData(res?.data);
    } catch (e) {
      setErr("Failed to sync clinic data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress size={28} />
      </Box>
    );
  }

  if (err) {
    return (
      <Alert severity="error" sx={{ mb: 3 }}>
        {err}
      </Alert>
    );
  }

  const Card = ({ title, value, sub }) => (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        border: "1px solid #eee",
        borderRadius: 3,
        height: "100%"
      }}
    >
      <Typography
        variant="caption"
        color="text.secondary"
        fontWeight="700"
        sx={{ textTransform: "uppercase" }}
      >
        {title}
      </Typography>

      <Typography variant="h4" fontWeight="800" sx={{ my: 1 }}>
        {value || 0}
      </Typography>

      {sub && (
        <Typography variant="caption" color="text.secondary">
          {sub}
        </Typography>
      )}
    </Paper>
  );

  return (
    <Box mb={5}>
      <Box
        mb={3}
        display="flex"
        justifyContent="space-between"
        alignItems="flex-end"
      >
        <Box>
          <Typography variant="h5" fontWeight="700">
            {data?.name}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Clinic Code: <strong>{data?.code}</strong>
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mb: 4 }} />

      <Grid container spacing={3}>
        <Grid item xs={12} sm={4}>
          <Card
            title="Registered Users"
            value={data?.userCount}
            sub="Staff and Patients"
          />
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card
            title="Total Appointments"
            value={data?.appointmentCount}
            sub="All time"
          />
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card
            title="Live Queue"
            value={data?.queueCount}
            sub="Today"
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default ClinicStats;