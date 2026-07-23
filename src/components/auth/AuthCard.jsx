import { Box, Typography } from "@mui/material";
import { authCardSx } from "./authStyles";
import { colors } from "../../theme/colors";
import AuthBackButton from "./AuthBackButton";

export default function AuthCard({
  title,
  subtitle,
  children,
  footer,
  backTo,
  backLabel,
  onBack,
}) {
  return (
    <Box sx={authCardSx}>
      <Box
        sx={{
          px: { xs: 3, sm: 4 },
          pt: { xs: 3.5, sm: 4 },
          pb: footer ? 2.5 : { xs: 3.5, sm: 4 },
        }}
      >
        {(backTo || onBack) && (
          <AuthBackButton to={backTo} label={backLabel} onClick={onBack} />
        )}

        <Typography
          align="center"
          component="h1"
          sx={{
            fontSize: { xs: "1.65rem", sm: "1.85rem" },
            fontWeight: 800,
            letterSpacing: 4,
            background: "linear-gradient(135deg, #A78BFA, #F472B6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          WAVE
        </Typography>

        {title && (
          <Typography
            variant="h5"
            align="center"
            component="h2"
            sx={{
              color: colors.text.primary,
              fontWeight: 700,
              mt: 2.5,
              fontSize: { xs: "1.25rem", sm: "1.4rem" },
            }}
          >
            {title}
          </Typography>
        )}

        {subtitle && (
          <Typography
            align="center"
            sx={{
              color: colors.text.muted,
              mt: 1,
              mb: 3,
              fontSize: { xs: "0.9rem", sm: "0.95rem" },
              lineHeight: 1.6,
            }}
          >
            {subtitle}
          </Typography>
        )}

        {children}
      </Box>

      {footer && (
        <Box
          sx={{
            px: { xs: 3, sm: 4 },
            py: 2,
            borderTop: `1px solid ${colors.border}`,
            textAlign: "center",
          }}
        >
          {footer}
        </Box>
      )}
    </Box>
  );
}
