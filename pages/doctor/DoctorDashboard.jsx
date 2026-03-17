import React, { useState, useEffect, useCallback } from "react";
import {
  Container, Typography, Paper, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow,
  Button, Chip, CircularProgress, Alert, TextField, Dialog,
  DialogTitle, DialogContent, DialogActions, Stack, IconButton, Grid
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { api } from "../../services/api";

const DoctorDashboard = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [open, setOpen] = useState(false);
  const [row, setRow] = useState(null);

  const [prescription, setPrescription] = useState({
    medicines: [{ name: "", dosage: "", duration: "" }],
    notes: ""
  });

  const [report, setReport] = useState({
    diagnosis: "",
    testRecommended: "",
    remarks: ""
  });

  const loadQueue = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/doctor/queue");
      setList(res?.data || []);
    } catch (e) {
      setError("Failed to load your daily patient queue.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQueue();
  }, [loadQueue]);

  const handleOpen = (item) => {
    setRow(item);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setRow(null);
    setPrescription({
      medicines: [{ name: "", dosage: "", duration: "" }],
      notes: ""
    });
    setReport({
      diagnosis: "",
      testRecommended: "",
      remarks: ""
    });
  };

  const addMedicine = () => {
    setPrescription((prev) => ({
      ...prev,
      medicines: [...prev.medicines, { name: "", dosage: "", duration: "" }]
    }));
  };

  const changeMedicine = (i, field, val) => {
    const updated = [...prescription.medicines];
    updated[i][field] = val;
    setPrescription({ ...prescription, medicines: updated });
  };

  const removeMedicine = (i) => {
    const updated = prescription.medicines.filter((_, idx) => idx !== i);
    setPrescription({
      ...prescription,
      medicines: updated.length ? updated : [{ name: "", dosage: "", duration: "" }]
    });
  };

  const submitData = async () => {
    if (!row) return;

    const id = row?.appointment?.id;
    if (!id) {
      alert("Something went wrong. Missing appointment.");
      return;
    }

    try {
      await Promise.all([
        api.post(`/prescriptions/${id}`, prescription),
        api.post(`/reports/${id}`, report)
      ]);
      handleClose();
      loadQueue();
    } catch (e) {
      alert("Failed to save data.");
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="800" mb={4}>
        Doctor Portal
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ border: "1px solid #eee", borderRadius: 3 }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "#fafafa" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Token</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Patient</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>
                Action
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 8 }}>
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : list.length ? (
              list.map((item, i) => (
                <TableRow key={item.id || i} hover>
                  <TableCell>
                    <Typography fontWeight="700" color="primary">
                      #{item.tokenNumber}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    {item.appointment?.patient?.name || ""}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={item.status}
                      size="small"
                      variant="outlined"
                      color={
                        item.status === "in_progress"
                          ? "primary"
                          : "default"
                      }
                    />
                  </TableCell>

                  <TableCell align="right">
                    <Button
                      variant="contained"
                      disableElevation
                      onClick={() => handleOpen(item)}
                      disabled={
                        item.status !== "in_progress" &&
                        item.status !== "done"
                      }
                    >
                      Add Medical Data
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 10 }}>
                  No patients in the queue
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
        <DialogTitle sx={{ fontWeight: 700 }}>
          Treatment #{row?.tokenNumber}
        </DialogTitle>

        <DialogContent dividers>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" color="primary" gutterBottom>
                Prescription
              </Typography>

              {prescription.medicines.map((med, i) => (
                <Stack key={i} direction="row" spacing={1} mb={2}>
                  <TextField
                    size="small"
                    label="Medicine"
                    value={med.name}
                    onChange={(e) =>
                      changeMedicine(i, "name", e.target.value)
                    }
                  />
                  <TextField
                    size="small"
                    label="Dosage"
                    value={med.dosage}
                    onChange={(e) =>
                      changeMedicine(i, "dosage", e.target.value)
                    }
                  />
                  <TextField
                    size="small"
                    label="Duration"
                    value={med.duration}
                    onChange={(e) =>
                      changeMedicine(i, "duration", e.target.value)
                    }
                  />
                  <IconButton onClick={() => removeMedicine(i)} color="error">
                    <DeleteIcon />
                  </IconButton>
                </Stack>
              ))}

              <Button
                startIcon={<AddIcon />}
                onClick={addMedicine}
                size="small"
                sx={{ mb: 2 }}
              >
                Add Drug
              </Button>

              <TextField
                fullWidth
                multiline
                rows={2}
                label="Notes"
                value={prescription.notes}
                onChange={(e) =>
                  setPrescription({
                    ...prescription,
                    notes: e.target.value
                  })
                }
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="h6" color="secondary" gutterBottom>
                Medical Report
              </Typography>

              <Stack spacing={2}>
                <TextField
                  label="Diagnosis"
                  fullWidth
                  value={report.diagnosis}
                  onChange={(e) =>
                    setReport({ ...report, diagnosis: e.target.value })
                  }
                />
                <TextField
                  label="Test Recommended"
                  fullWidth
                  value={report.testRecommended}
                  onChange={(e) =>
                    setReport({
                      ...report,
                      testRecommended: e.target.value
                    })
                  }
                />
                <TextField
                  label="Remarks"
                  fullWidth
                  multiline
                  rows={4}
                  value={report.remarks}
                  onChange={(e) =>
                    setReport({ ...report, remarks: e.target.value })
                  }
                />
              </Stack>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={submitData} disableElevation>
            Submit Records
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default DoctorDashboard;