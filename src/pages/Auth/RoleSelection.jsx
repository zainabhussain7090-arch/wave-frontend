import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  Button,
  Avatar
} from "@mui/material";

import HeadphonesIcon from "@mui/icons-material/Headphones";
import MicIcon from "@mui/icons-material/Mic";

import { useNavigate } from "react-router-dom";

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#0D0D0D",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <Container maxWidth="md">
        {/* Logo */}
        <Typography
          variant="h4"
          align="center"
          sx={{
            color: "#fff",
            fontWeight: 700,
            letterSpacing: 4
          }}
        >
          🎵 WAVE
        </Typography>

        {/* Subtitle */}
        <Typography
          align="center"
          sx={{
            color: "#9E9E9E",
            mt: 1,
            mb: 5,
            fontSize: 17
          }}
        >
          Select your role to get started
        </Typography>

        <Grid container spacing={3}>
          {/* Listener */}
          <Grid item xs={12} md={6}>
            <Card
              onClick={() => navigate("/register/listener")}
              sx={{
                background: "#181818",
                color: "#fff",
                borderRadius: "24px",
                cursor: "pointer",
                height: "100%",
                transition: "0.3s",
                border: "1px solid #2B2B2B",
                "&:hover": {
                  transform: "translateY(-8px) scale(1.02)",
                  border: "1px solid #1DB954",
                  background: "#1E1E1E",
                  boxShadow: "0 20px 40px rgba(29,185,84,.25)"
                }
              }}
            >
              <CardContent
                sx={{
                  textAlign: "center",
                  py: 4,
                  px: 3
                }}
              >
                <Avatar
                  sx={{
                    width: 70,
                    height: 70,
                    bgcolor: "#fff",
                    mx: "auto"
                  }}
                >
                  <HeadphonesIcon
                    sx={{
                      color: "#1DB954",
                      fontSize: 38
                    }}
                  />
                </Avatar>

                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mt={2}
                >
                  Listener
                </Typography>

                <Typography
                  sx={{
                    color: "#B3B3B3",
                    mt: 2,
                    minHeight: 60
                  }}
                >
                  Enjoy millions of songs,
                  create playlists and
                  discover new artists.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Artist */}
          <Grid item xs={12} md={6}>
            <Card
              onClick={() => navigate("/register/artist")}
              sx={{
                background: "#181818",
                color: "#fff",
                borderRadius: "24px",
                cursor: "pointer",
                height: "100%",
                transition: "0.3s",
                border: "1px solid #2B2B2B",
                "&:hover": {
                  transform: "translateY(-8px) scale(1.02)",
                  border: "1px solid #1DB954",
                  background: "#1E1E1E",
                  boxShadow: "0 20px 40px rgba(29,185,84,.25)"
                }
              }}
            >
              <CardContent
                sx={{
                  textAlign: "center",
                  py: 4,
                  px: 3
                }}
              >
                <Avatar
                  sx={{
                    width: 70,
                    height: 70,
                    bgcolor: "#fff",
                    mx: "auto"
                  }}
                >
                  <MicIcon
                    sx={{
                      color: "#1DB954",
                      fontSize: 38
                    }}
                  />
                </Avatar>

                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mt={2}
                >
                  Artist
                </Typography>

                <Typography
                  sx={{
                    color: "#B3B3B3",
                    mt: 2,
                    minHeight: 60
                  }}
                >
                  Share your music,
                  connect with listeners
                  and grow your audience.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Login */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mt: 5
          }}
        >
          <Typography sx={{ color: "#8A8A8A" }}>
            Already have an account?
          </Typography>

          <Button
            onClick={() => navigate("/login")}
            sx={{
              ml: 1,
              color: "#1DB954",
              textTransform: "none",
              fontWeight: "bold"
            }}
          >
            Sign In
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default RoleSelection;