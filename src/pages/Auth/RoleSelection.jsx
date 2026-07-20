import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";
import HeadphonesIcon from "@mui/icons-material/Headphones";
import MicIcon from "@mui/icons-material/Mic";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import { authLinkSx, roleCardSx } from "../../components/auth/authStyles";
import { LOGIN, REGISTER } from "../../constants/route_constants";
import { colors } from "../../theme/colors";

const roles = [
  {
    key: "listener",
    title: "Listener",
    description: "Enjoy millions of songs, create playlists, and discover new artists.",
    icon: HeadphonesIcon,
    path: "/register/listener",
    accent: "linear-gradient(135deg, #8B5CF6, #6366F1)",
  },
  {
    key: "artist",
    title: "Artist",
    description: "Share your music, connect with listeners, and grow your audience.",
    icon: MicIcon,
    path: "/register/artist",
    accent: "linear-gradient(135deg, #EC4899, #F97316)",
  },
];

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <AuthLayout maxWidth={720}>
      <AuthCard
        title="Get started with WAVE"
        subtitle="Choose how you want to use the platform."
        backTo={LOGIN}
        backLabel="Back to sign in"
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: { xs: 2, sm: 2.5 },
          }}
        >
          {roles.map((role) => {
            const Icon = role.icon;

            return (
              <Card
                key={role.key}
                elevation={0}
                onClick={() => navigate(role.path)}
                sx={roleCardSx}
              >
                <CardContent
                  sx={{
                    textAlign: "center",
                    px: { xs: 2.5, sm: 3 },
                    py: { xs: 3, sm: 3.5 },
                  }}
                >
                  <Avatar
                    sx={{
                      width: { xs: 60, sm: 68 },
                      height: { xs: 60, sm: 68 },
                      mx: "auto",
                      background: role.accent,
                      boxShadow: "0 10px 24px rgba(0, 0, 0, 0.25)",
                    }}
                  >
                    <Icon sx={{ fontSize: { xs: 30, sm: 34 }, color: "#fff" }} />
                  </Avatar>

                  <Typography
                    variant="h6"
                    sx={{
                      color: colors.text.primary,
                      fontWeight: 700,
                      mt: 2,
                    }}
                  >
                    {role.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: colors.text.muted,
                      mt: 1.25,
                      fontSize: { xs: "0.875rem", sm: "0.925rem" },
                      lineHeight: 1.6,
                      minHeight: { xs: "auto", sm: 72 },
                    }}
                  >
                    {role.description}
                  </Typography>

                  <Button
                    fullWidth
                    sx={{
                      mt: 2.5,
                      py: 1.1,
                      borderRadius: "10px",
                      textTransform: "none",
                      fontWeight: 700,
                      color: colors.text.primary,
                      border: `1px solid ${colors.border}`,
                      background: "rgba(255, 255, 255, 0.03)",
                      "&:hover": {
                        borderColor: colors.primary.main,
                        background: "rgba(139, 92, 246, 0.12)",
                      },
                    }}
                  >
                    Continue as {role.title}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={0.5}
          alignItems="center"
          justifyContent="center"
          sx={{ mt: { xs: 3, sm: 4 } }}
        >
          <Typography sx={{ color: colors.text.muted, fontSize: "0.9rem" }}>
            Already have an account?
          </Typography>
          <Button
            onClick={() => navigate(LOGIN)}
            sx={{
              ...authLinkSx,
              minWidth: "auto",
              p: { xs: 0.5, sm: "6px 8px" },
              fontSize: "0.9rem",
            }}
          >
            Sign in
          </Button>
        </Stack>
      </AuthCard>
    </AuthLayout>
  );
}

export default RoleSelection;
