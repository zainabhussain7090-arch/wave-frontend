import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  MenuItem
} from "@mui/material";

import { register } from "../../services/authService";

function ListenerRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role_id: 5,
    agree: false
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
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

    try {
      await register({
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password,
        role_id: 5
      });

      alert("Listener registered successfully.");

      navigate("/login");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Registration failed."
      );

    }
  };

  const textFieldStyle = {
    mt: 2,

    "& .MuiOutlinedInput-root": {
      color: "#fff",
      backgroundColor: "#242424",
      borderRadius: "12px",

      "& fieldset": {
        borderColor: "#3A3A3A"
      },

      "&:hover fieldset": {
        borderColor: "#1DB954"
      },

      "&.Mui-focused fieldset": {
        borderColor: "#1DB954"
      }
    },

    "& .MuiInputLabel-root": {
      color: "#A0A0A0"
    },

    "& .MuiInputLabel-root.Mui-focused": {
      color: "#1DB954"
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#0D0D0D",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        py: 5
      }}
    >
      <Container maxWidth="xs">
        <Card
          sx={{
            background: "#181818",
            borderRadius: "24px",
            color: "#fff",
            p: 3,
            boxShadow: "0 20px 50px rgba(0,0,0,.45)"
          }}
        >
          <CardContent>

            <Typography
              variant="h4"
              align="center"
              fontWeight="bold"
            >
              🎵 WAVE
            </Typography>

            <Typography
              align="center"
              sx={{
                color: "#B3B3B3",
                mt: 1,
                mb: 4
              }}
            >
              Join WAVE as a Listener
            </Typography>

            <TextField
              select
              fullWidth
              label="Continue As"
              value="Listener"
              InputProps={{
                readOnly: true
              }}
              sx={textFieldStyle}
            >
              <MenuItem value="Listener">
                Listener
              </MenuItem>
            </TextField>

            <TextField
              fullWidth
              label="Full Name"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              sx={textFieldStyle}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              sx={textFieldStyle}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              sx={textFieldStyle}
            />

            <TextField
              fullWidth
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              sx={textFieldStyle}
            />

            <FormControlLabel
              sx={{ mt: 2 }}
              control={
                <Checkbox
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                  sx={{
                    color: "#1DB954",

                    "&.Mui-checked": {
                      color: "#1DB954"
                    }
                  }}
                />
              }
              label={
                <Typography
                  sx={{
                    color: "#B3B3B3"
                  }}
                >
                  I agree to the Terms & Conditions
                </Typography>
              }
            />

            <Button
              fullWidth
              variant="contained"
              onClick={handleSubmit}
              sx={{
                mt: 3,
                py: 1.5,
                borderRadius: "12px",
                background: "#1DB954",
                textTransform: "none",
                fontWeight: "bold",
                fontSize: "16px",
                transition: "0.3s",

                "&:hover": {
                  background: "#169C46",
                  transform: "translateY(-2px)"
                }
              }}
            >
              Register as Listener
            </Button>

            <Button
              fullWidth
              onClick={() => navigate("/login")}
              sx={{
                mt: 2,
                color: "#1DB954",
                textTransform: "none",
                fontWeight: "bold"
              }}
            >
              Already have an account? Sign In
            </Button>

          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

export default ListenerRegister;