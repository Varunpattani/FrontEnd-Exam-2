// import React, { useState, useEffect, useCallback } from "react";
// import {
//   Container, Typography, Box, Paper, Table, TableBody,
//   TableCell, TableContainer, TableHead, TableRow,
//   Button, Chip, CircularProgress, Alert, Dialog,
//   DialogTitle, DialogContent, DialogActions, TextField, MenuItem, Stack
// } from "@mui/material";
// import AddIcon from "@mui/icons-material/Add";
// import {api} from "../../services/api";

// const AdminDashboard = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [err, setErr] = useState("");

//   const [open, setOpen] = useState(false);
//   const [saving, setSaving] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "",
//     phone: ""
//   });

//   const fetchUsers = useCallback(async () => {
//     setLoading(true);
//     setErr("");
//     try {
//       const res = await api.get("/admin/users");
//       setUsers(res?.data || []);
//     } catch (e) {
//       setErr("Failed to fetch the user directory.");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchUsers();
//   }, [fetchUsers]);

//   const onChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   };

//   const createUser = async (e) => {
//     e.preventDefault();
//     setSaving(true);

//     try {
//       await api.post("/admin/users", form);
//       setOpen(false);
//       setForm({
//         name: "",
//         email: "",
//         password: "",
//         role: "doctor",
//         phone: ""
//       });
//       fetchUsers();
//     } catch (e) {
//       const msg = e?.response?.data?.message || "Error creating user.";
//       alert(msg);
//     } finally {
//       setSaving(false);
//     }
//   };

//   const roleChip = (role) => {
//     const map = {
//       admin: "error",
//       doctor: "primary",
//       receptionist: "secondary",
//       patient: "info"
//     };

//     return (
//       <Chip
//         label={role}
//         size="small"
//         color={map[role?.toLowerCase()] || "default"}
//         variant="outlined"
//         sx={{ fontWeight: 600, textTransform: "capitalize" }}
//       />
//     );
//   };

//   return (
//     <Container maxWidth="lg" sx={{ py: 4 }}>
//       <Box
//         display="flex"
//         justifyContent="space-between"
//         alignItems="center"
//         mb={4}
//       >
//         <Typography variant="h4" fontWeight="800">
//           Clinic Administration
//         </Typography>

//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           onClick={() => setOpen(true)}
//           disableElevation
//           sx={{ borderRadius: 2 }}
//         >
//           Add User
//         </Button>
//       </Box>

//       {err && (
//         <Alert severity="error" sx={{ mb: 3 }}>
//           {err}
//         </Alert>
//       )}

//       <TableContainer
//         component={Paper}
//         elevation={0}
//         sx={{ border: "1px solid #eee", borderRadius: 3 }}
//       >
//         <Table>
//           <TableHead sx={{ bgcolor: "#fafafa" }}>
//             <TableRow>
//               <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Phone</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Role</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {loading ? (
//               <TableRow>
//                 <TableCell colSpan={4} align="center" sx={{ py: 8 }}>
//                   <CircularProgress size={28} />
//                 </TableCell>
//               </TableRow>
//             ) : users.length ? (
//               users.map((u) => (
//                 <TableRow key={u.id} hover>
//                   <TableCell sx={{ fontWeight: 500 }}>
//                     {u.name}
//                   </TableCell>
//                   <TableCell>{u.email}</TableCell>
//                   <TableCell>{u.phone || "---"}</TableCell>
//                   <TableCell>{roleChip(u.role)}</TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={4} align="center" sx={{ py: 10 }}>
//                   No users found
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
//         <form onSubmit={createUser}>
//           <DialogTitle sx={{ fontWeight: 700 }}>
//             Create New Account
//           </DialogTitle>

//           <DialogContent>
//             <Stack spacing={2} sx={{ mt: 1 }}>
//               <TextField
//                 label="Full Name"
//                 name="name"
//                 fullWidth
//                 required
//                 value={form.name}
//                 onChange={onChange}
//               />

//               <TextField
//                 label="Email"
//                 name="email"
//                 type="email"
//                 fullWidth
//                 required
//                 value={form.email}
//                 onChange={onChange}
//               />

//               <TextField
//                 label="Password"
//                 name="password"
//                 type="password"
//                 fullWidth
//                 required
//                 value={form.password}
//                 onChange={onChange}
//               />

//               <TextField
//                 label="Phone"
//                 name="phone"
//                 fullWidth
//                 required
//                 value={form.phone}
//                 onChange={onChange}
//               />

//               <TextField
//                 select
//                 label="Assign Role"
//                 name="role"
//                 fullWidth
//                 value={form.role}
//                 onChange={onChange}
//               >
//                 <MenuItem value="doctor">Doctor</MenuItem>
//                 <MenuItem value="receptionist">Receptionist</MenuItem>
//                 <MenuItem value="patient">Patient</MenuItem>
//               </TextField>
//             </Stack>
//           </DialogContent>

//           <DialogActions sx={{ p: 3 }}>
//             <Button onClick={() => setOpen(false)} color="inherit">
//               Cancel
//             </Button>

//             <Button
//               type="submit"
//               variant="contained"
//               disabled={saving}
//               disableElevation
//             >
//               {saving ? "Creating..." : "Create User"}
//             </Button>
//           </DialogActions>
//         </form>
//       </Dialog>
//     </Container>
//   );
// };

// export default AdminDashboard;

import React, { useState, useEffect, useCallback } from "react";
import {
  Container, Typography, Box, Paper, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow,
  Button, Chip, CircularProgress, Alert, Dialog,
  DialogTitle, DialogContent, DialogActions, TextField,
  MenuItem, Stack, Grid, Divider
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import {api} from "../../services/api";

const AdminDashboard = () => {
  const [clinic, setClinic] = useState(null);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "doctor",
    phone: ""
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    setErr("");

    try {
      const [cRes, uRes] = await Promise.all([
        api.get("/admin/clinic"),
        api.get("/admin/users")
      ]);

      setClinic(cRes?.data);
      setUsers(uRes?.data || []);
    } catch (e) {
      setErr("Failed to sync dashboard data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const onChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const createUser = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await api.post("/admin/users", form);
      setOpen(false);
      setForm({
        name: "",
        email: "",
        password: "",
        role: "doctor",
        phone: ""
      });
      loadData();
    } catch (e) {
      alert(e?.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const Card = ({ label, value }) => (
    <Paper
      elevation={0}
      sx={{ p: 3, border: "1px solid #eee", borderRadius: 3 }}
    >
      <Typography
        variant="caption"
        color="text.secondary"
        fontWeight="700"
        sx={{ textTransform: "uppercase" }}
      >
        {label}
      </Typography>

      <Typography variant="h4" fontWeight="800" mt={1}>
        {value || 0}
      </Typography>
    </Paper>
  );

  if (loading && !clinic) {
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
      <Box mb={5}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-end"
          mb={3}
        >
          <Box>
            <Typography variant="h4" fontWeight="800">
              {clinic?.name}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Code: <strong>{clinic?.code}</strong>
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <Card label="System Users" value={clinic?.userCount} />
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card label="Total Appointments" value={clinic?.appointmentCount} />
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card label="Active Queue" value={clinic?.queueCount} />
          </Grid>
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h5" fontWeight="700">
          User Directory
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
          disableElevation
          sx={{ borderRadius: 2 }}
        >
          Add User
        </Button>
      </Box>

      {err && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {err}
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
              <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Phone</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Role</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.length ? (
              users.map((u, i) => (
                <TableRow key={u.id || i} hover>
                  <TableCell sx={{ fontWeight: 500 }}>
                    {u.name}
                  </TableCell>

                  <TableCell>{u.email}</TableCell>

                  <TableCell>{u.phone || "---"}</TableCell>

                  <TableCell>
                    <Chip
                      label={u.role}
                      size="small"
                      variant="outlined"
                      color={u.role === "doctor" ? "primary" : "default"}
                      sx={{
                        textTransform: "capitalize",
                        fontWeight: 600
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 8 }}>
                  No users yet
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <form onSubmit={createUser}>
          <DialogTitle sx={{ fontWeight: 700 }}>
            Create Account
          </DialogTitle>

          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                label="Full Name"
                name="name"
                fullWidth
                required
                value={form.name}
                onChange={onChange}
              />

              <TextField
                label="Email"
                name="email"
                type="email"
                fullWidth
                required
                value={form.email}
                onChange={onChange}
              />

              <TextField
                label="Password"
                name="password"
                type="password"
                fullWidth
                required
                value={form.password}
                onChange={onChange}
              />

              <TextField
                label="Phone"
                name="phone"
                fullWidth
                required
                value={form.phone}
                onChange={onChange}
              />

              <TextField
                select
                label="Role"
                name="role"
                fullWidth
                value={form.role}
                onChange={onChange}
              >
                <MenuItem value="doctor">Doctor</MenuItem>
                <MenuItem value="receptionist">Receptionist</MenuItem>
                <MenuItem value="patient">Patient</MenuItem>
              </TextField>
            </Stack>
          </DialogContent>

          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setOpen(false)} color="inherit">
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              disabled={saving}
              disableElevation
            >
              {saving ? "Creating..." : "Create"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default AdminDashboard;