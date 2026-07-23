import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  Box,
  Button,
  Link as MuiLink,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import AuthLayout from "../components/auth/AuthLayout";
import AuthCard from "../components/auth/AuthCard";
import {
  authLinkSx,
  authPrimaryButtonSx,
  authTextFieldSx,
} from "../components/auth/authStyles";
import { loginSuccess } from "../redux/slices/authSlice";
import { login } from "../services/authService";
import { FORGOT_PASSWORD, REGISTER } from "../constants/route_constants";
import { colors } from "../theme/colors";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await login(formData);
      dispatch(loginSuccess(response));

      if (response.must_change_password) {
        navigate("/change-password");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "An error occurred during login. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Welcome back"
        subtitle="Sign in to continue listening and managing your music."
        backTo={REGISTER}
        backLabel="Back to role selection"
        footer={
          <Typography sx={{ color: colors.text.muted, fontSize: "0.75rem" }}>
            © 2026 WAVE. All rights reserved.
          </Typography>
        }
      >
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2.5}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
              sx={authTextFieldSx}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              sx={authTextFieldSx}
            />

            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <MuiLink
                component={Link}
                to={FORGOT_PASSWORD}
                sx={authLinkSx}
                variant="body2"
              >
                Forgot password?
              </MuiLink>
            </Box>

            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={loading}
              sx={authPrimaryButtonSx}
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </Stack>
        </Box>

        <Typography
          align="center"
          sx={{ color: colors.text.muted, mt: 3, fontSize: "0.9rem" }}
        >
          Don&apos;t have an account?{" "}
          <MuiLink component={Link} to={REGISTER} sx={authLinkSx}>
            Create one
          </MuiLink>
        </Typography>
      </AuthCard>
    </AuthLayout>
  );
}

export default Login;
