import React, { useState, useEffect, useCallback } from "react";
import {
  Container, Typography, Box, Paper, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow,
  Button, TextField, Chip, CircularProgress, Alert
} from "@mui/material";
import {api} from "../../services/api";

const ReceptionistDashboard = () => {
  const [queueList, setQueueList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const fetchQueue = useCallback(async () => {
    setIsLoading(true);
    setErrMsg("");

    try {
      const res = await api.get(`/queue?date=${date}`);
      setQueueList(res?.data || []);
    } catch (e) {
      console.log("queue fetch failed", e);
      setErrMsg("Could not sync with the live queue.");
    } finally {
      setIsLoading(false);
    }
  }, [date]);

  useEffect(() => {
    fetchQueue();
  }, [fetchQueue]);

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/queue/${id}`, { status });
      fetchQueue();
    } catch (e) {
      alert("Status update failed. Check your connection.");
    }
  };

  const statusMeta = (status) => {
    const map = {
      waiting: { color: "warning", label: "Waiting" },
      "in-progress": { color: "primary", label: "With Doctor" },
      done: { color: "success", label: "Finished" },
      skipped: { color: "error", label: "Skipped" }
    };

    return map[status] || { color: "default", label: status };
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
      >
        <Typography variant="h4" fontWeight="800">
          Clinic Queue
        </Typography>

        <TextField
          type="date"
          size="small"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          sx={{ width: 200 }}
        />
      </Box>

      {errMsg ? (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {errMsg}
        </Alert>
      ) : null}

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ border: "1px solid #eee", borderRadius: 3 }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "#fafafa" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "700" }}>Token</TableCell>
              <TableCell sx={{ fontWeight: "700" }}>Patient</TableCell>
              <TableCell sx={{ fontWeight: "700" }}>Status</TableCell>
              <TableCell align="right" sx={{ fontWeight: "700" }}>
                Management
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 10 }}>
                  <CircularProgress size={28} thickness={5} />
                </TableCell>
              </TableRow>
            ) : queueList && queueList.length ? (
              queueList.map((item, idx) => {
                const meta = statusMeta(item.status);
                const patient = item.appointment?.patient || {};

                return (
                  <TableRow key={item.id || idx} hover>
                    <TableCell>
                      <Typography
                        variant="h6"
                        fontWeight="700"
                        color="primary"
                      >
                        #{item.tokenNumber}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Box>
                        <Typography variant="body1" fontWeight="500">
                          {patient.name || "Anonymous"}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {patient.phone}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={meta.label}
                        color={meta.color}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>

                    <TableCell align="right">
                      <Box display="flex" justifyContent="flex-end" gap={1}>
                        {item.status === "waiting" && (
                          <Button
                            variant="contained"
                            size="small"
                            disableElevation
                            onClick={() =>
                              handleStatusChange(item.id, "in-progress")
                            }
                          >
                            Call
                          </Button>
                        )}

                        {item.status === "in-progress" && (
                          <Button
                            variant="contained"
                            color="success"
                            size="small"
                            disableElevation
                            onClick={() =>
                              handleStatusChange(item.id, "done")
                            }
                          >
                            Done
                          </Button>
                        )}

                        {(item.status === "waiting" ||
                          item.status === "in-progress") && (
                          <Button
                            variant="text"
                            color="error"
                            size="small"
                            onClick={() =>
                              handleStatusChange(item.id, "skipped")
                            }
                          >
                            Skip
                          </Button>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 10 }}>
                  <Typography color="text.secondary">
                    No appointments for this date.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default ReceptionistDashboard;