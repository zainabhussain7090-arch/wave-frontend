import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Link as MuiLink,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import AuthLayout from "./AuthLayout";
import AuthCard from "./AuthCard";
import {
  authCheckboxSx,
  authLinkSx,
  authPrimaryButtonSx,
  authTextFieldSx,
} from "./authStyles";
import { register } from "../../services/authService";
import { LOGIN, REGISTER } from "../../constants/route_constants";
import { colors } from "../../theme/colors";

export default function RegisterForm({
  roleLabel,
  roleId,
  subtitle,
  submitLabel,
  successMessage,
}) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!formData.agree) {
      alert("Please accept the Terms & Conditions.");
      return;
    }

    setLoading(true);

    try {
      await register({
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password,
        role_id: roleId,
      });

      alert(successMessage);
      navigate(LOGIN);
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout maxWidth={480}>
      <AuthCard
        title={`Join as ${roleLabel}`}
        subtitle={subtitle}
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
              select
              fullWidth
              label="Continue as"
              value={roleLabel}
              InputProps={{ readOnly: true }}
              sx={authTextFieldSx}
            >
              <MenuItem value={roleLabel}>{roleLabel}</MenuItem>
            </TextField>

            <TextField
              fullWidth
              label="Full name"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              required
              autoComplete="name"
              sx={authTextFieldSx}
            />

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
              autoComplete="new-password"
              sx={authTextFieldSx}
            />

            <TextField
              fullWidth
              label="Confirm password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              autoComplete="new-password"
              sx={authTextFieldSx}
            />

            <FormControlLabel
              control={
                <Checkbox
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                  sx={authCheckboxSx}
                />
              }
              label={
                <Typography sx={{ color: colors.text.muted, fontSize: "0.9rem" }}>
                  I agree to the Terms & Conditions
                </Typography>
              }
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={loading}
              sx={authPrimaryButtonSx}
            >
              {loading ? "Creating account..." : submitLabel}
            </Button>
          </Stack>
        </Box>

        <Typography
          align="center"
          sx={{ color: colors.text.muted, mt: 3, fontSize: "0.9rem" }}
        >
          Already have an account?{" "}
          <MuiLink component={Link} to={LOGIN} sx={authLinkSx}>
            Sign in
          </MuiLink>
        </Typography>
      </AuthCard>
    </AuthLayout>
  );
}
