import React, { useState, useContext, useCallback, useMemo } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Grid,
  Link,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import AppContext from "../contexts/AppContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, error, loading } = useContext(AppContext);

  const [email, setEmail] = useState("demo@utilitypulse.com");
  const [password, setPassword] = useState("demo123");
  const [formError, setFormError] = useState("");

  // Memoize event handlers to prevent unnecessary re-renders
  const handleEmailChange = useCallback((e) => {
    setEmail(e.target.value);
  }, []);

  const handlePasswordChange = useCallback((e) => {
    setPassword(e.target.value);
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      // Simple form validation
      if (!email) {
        setFormError("Email is required");
        return;
      }
      if (!password) {
        setFormError("Password is required");
        return;
      }
      setFormError("");

      try {
        // For demo purposes, accept any credentials
        localStorage.setItem(
          "user",
          JSON.stringify({ email, name: "Demo User", role: "Admin" })
        );
        // IMPORTANT: set isAuthenticated so the ProtectedRoute passes
        localStorage.setItem("isAuthenticated", "true");

        navigate("/dashboard");
      } catch (err) {
        console.error("Login error:", err);
      }
    },
    [email, password, navigate]
  );

  const handleTrialDemo = useCallback(() => {
    localStorage.setItem(
      "user",
      JSON.stringify({
        email: "trial@utilitypulse.com",
        name: "Trial User",
        role: "Viewer",
      })
    );
    // Same here, set user as authenticated
    localStorage.setItem("isAuthenticated", "true");

    // Redirect to the dashboard
    navigate("/dashboard");
  }, [navigate]);

  // Memoize the form content to prevent unnecessary re-renders
  const formContent = useMemo(
    () => (
      <form onSubmit={handleSubmit}>
        <TextField
          label="Email"
          type="email"
          fullWidth
          margin="normal"
          variant="outlined"
          value={email}
          onChange={handleEmailChange}
          disabled={loading}
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          variant="outlined"
          value={password}
          onChange={handlePasswordChange}
          disabled={loading}
        />

        <Box sx={{ mt: 1, mb: 3, textAlign: "right" }}>
          <Link href="#" underline="hover">
            Forgot password?
          </Link>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={loading}
          sx={{
            py: 1.5,
            backgroundColor: "#FF9900",
            color: "white",
            fontWeight: 600,
            "&:hover": { backgroundColor: "#e68a00" },
          }}
        >
          {loading ? <CircularProgress size={24} /> : "Sign In"}
        </Button>
      </form>
    ),
    [
      email,
      password,
      loading,
      handleEmailChange,
      handlePasswordChange,
      handleSubmit,
    ]
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: "linear-gradient(135deg, #232F3E 0%, #37475A 100%)",
        py: 4,
      }}
    >
      <Container maxWidth="md">
        <Grid
          container
          spacing={0}
          sx={{
            borderRadius: 2,
            overflow: "hidden",
            boxShadow: "0 6px 30px rgba(0,0,0,0.2)",
          }}
        >
          {/* Left Side - Info Panel */}
          <Grid
            item
            xs={12}
            md={5}
            sx={{
              bgcolor: "#232F3E",
              color: "white",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              p: 4,
            }}
          >
            <Typography
              variant="h4"
              component="h1"
              gutterBottom
              fontWeight="bold"
            >
              UtilityPulse
            </Typography>
            <Typography variant="body1" paragraph>
              Predictive Asset Management for Energy Utilities.
            </Typography>
            <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)", my: 3 }} />
            <Typography variant="body2" sx={{ mb: 1 }}>
              • Predict failures before they occur
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              • Optimize maintenance scheduling
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              • Centralize asset management
            </Typography>
            <Typography variant="body2">
              • Ensure regulatory compliance
            </Typography>
          </Grid>

          {/* Right Side - Login Form */}
          <Grid item xs={12} md={7} sx={{ bgcolor: "white", p: 4 }}>
            <Box sx={{ maxWidth: 400, mx: "auto" }}>
              <Typography
                variant="h5"
                component="h2"
                gutterBottom
                align="center"
                sx={{ mb: 3, fontWeight: 600 }}
              >
                Sign In
              </Typography>

              {(error || formError) && (
                <Alert severity="error" sx={{ mb: 3 }}>
                  {formError || error}
                </Alert>
              )}

              {formContent}

              <Box sx={{ mt: 3, mb: 3 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  onClick={handleTrialDemo}
                  sx={{
                    py: 1.5,
                    borderWidth: 2,
                    borderColor: "#FF9900",
                    color: "#FF9900",
                    fontWeight: 600,
                    "&:hover": { borderColor: "#e68a00", color: "#e68a00" },
                  }}
                >
                  Try Demo Version
                </Button>
              </Box>

              <Box sx={{ textAlign: "center" }}>
                <Typography variant="body2" color="text.secondary">
                  Demo credentials:
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Email: demo@utilitypulse.com | Password: demo123
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default React.memo(LoginPage);
