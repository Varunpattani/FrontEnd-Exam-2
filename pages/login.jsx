import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  CircularProgress
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { useAuth } from "../context/AuthProvider";

const LoginPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errMsg, setErrMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const { loginAuth } = useAuth();

  const onInputChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const submitLogin = async (e) => {
    e.preventDefault();

    setErrMsg("");
    setIsSubmitting(true);

    try {
      const res = await api.post("/auth/login", form);

      const token = res?.data?.token;
      const user = res?.data?.user;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      loginAuth(user);

      navigate("/", { replace: true });
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Login failed. Check your connection.";

      setErrMsg(message);
      console.error("login error", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          mt: 12,
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 4,
            width: "100%",
            borderRadius: 3,
            border: "1px solid #eaeaea"
          }}
        >
          <Typography
            variant="h5"
            textAlign="center"
            fontWeight="700"
            mb={1}
          >
            Clinic Management
          </Typography>

          <Typography
            variant="body2"
            textAlign="center"
            color="text.secondary"
            mb={4}
          >
            Welcome back! Please sign in.
          </Typography>

          {errMsg && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {errMsg}
            </Alert>
          )}

          <form onSubmit={submitLogin}>
            <TextField
              margin="normal"
              required
              fullWidth
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              value={form.email}
              onChange={onInputChange}
              sx={{ mb: 2 }}
            />

            <TextField
              margin="normal"
              required
              fullWidth
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={onInputChange}
              sx={{ mb: 3 }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={isSubmitting}
              sx={{
                py: 1.5,
                textTransform: "none",
                fontSize: "1rem",
                borderRadius: 2,
                boxShadow: "none",
                "&:hover": { boxShadow: "none" }
              }}
            >
              {isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

export default LoginPage;