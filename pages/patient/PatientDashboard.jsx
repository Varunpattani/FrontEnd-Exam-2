import React, { useEffect, useState } from "react";
import {
  Container, Typography, Button, Table,
  TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, Chip, Box, Alert, CircularProgress
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import {api} from "../../services/api";

export default function PatientDashboard() {

  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");

  const navigate = useNavigate();

  const loadAppointments = async () => {
    setIsLoading(true);
    setErrMsg("");

    try {
      const res = await api.get("/appointments/my");

      const list = res?.data || [];
      setAppointments(list);
    } catch (err) {
      setErrMsg("We couldn't load your appointments. Please refresh and try again.");
      console.error("error fetching appointments", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const renderStatus = (status) => {
    const map = {
      done: { color: "success", text: "Completed" },
      in_progress: { color: "primary", text: "In Progress" },
      skipped: { color: "error", text: "Missed" },
      waiting: { color: "warning", text: "Waiting" }
    };

    const cfg = map[status] || { color: "default", text: status || "Queued" };

    return (
      <Chip
        label={cfg.text}
        color={cfg.color}
        size="small"
        variant="outlined"
      />
    );
  };

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="60vh"
      >
        <CircularProgress size={40} />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
      >
        <Typography variant="h4" fontWeight="700">
          Patient Portal
        </Typography>

        <Button
          variant="contained"
          disableElevation
          onClick={() => navigate("/patient/book")}
          sx={{ borderRadius: 2, px: 3 }}
        >
          Book New Visit
        </Button>
      </Box>

      {errMsg && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {errMsg}
        </Alert>
      )}

      <Typography variant="h6" sx={{ mb: 2, opacity: 0.8 }}>
        Appointment History
      </Typography>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ border: "1px solid #eee", borderRadius: 2 }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "#fcfcfc" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Date</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Time Slot</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Token</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
              <TableCell align="right" sx={{ fontWeight: "bold" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {appointments.length > 0 ? (
              appointments.map((item, i) => {
                const token = item?.queueEntry?.tokenNumber;
                const status = item?.queueEntry?.status;

                return (
                  <TableRow key={i} hover>
                    <TableCell>{item.date}</TableCell>
                    <TableCell>{item.timeSlot}</TableCell>

                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {token ? `#${token}` : "---"}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      {renderStatus(status)}
                    </TableCell>

                    <TableCell align="right">
                      <Button
                        variant="text"
                        size="small"
                        onClick={() =>
                          navigate(`/patient/appointment/${item.id}`)
                        }
                      >
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                  <Typography color="text.secondary">
                    No appointments found. Start by booking a new visit.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

    </Container>
  );
}