import { Link as RouterLink } from "react-router-dom";
import { Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { colors } from "../../theme/colors";

export default function AuthBackButton({ to, label = "Back", onClick }) {
  const buttonSx = {
    alignSelf: "flex-start",
    mb: 1.5,
    px: 1,
    minWidth: "auto",
    color: colors.text.muted,
    textTransform: "none",
    fontWeight: 600,
    fontSize: "0.875rem",
    borderRadius: "10px",
    "&:hover": {
      color: colors.text.primary,
      background: "rgba(139, 92, 246, 0.1)",
    },
  };

  if (onClick) {
    return (
      <Button
        startIcon={<ArrowBackIcon sx={{ fontSize: 18 }} />}
        onClick={onClick}
        sx={buttonSx}
      >
        {label}
      </Button>
    );
  }

  return (
    <Button
      component={RouterLink}
      to={to}
      startIcon={<ArrowBackIcon sx={{ fontSize: 18 }} />}
      sx={buttonSx}
    >
      {label}
    </Button>
  );
}
