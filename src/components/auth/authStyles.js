import { colors } from "../../theme/colors";

export const authPageSx = {
  minHeight: "100vh",
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  px: { xs: 2, sm: 3 },
  py: { xs: 3, sm: 5 },
  background: `
    radial-gradient(ellipse 80% 55% at 50% -15%, rgba(139, 92, 246, 0.2), transparent),
    radial-gradient(ellipse 55% 45% at 100% 100%, rgba(236, 72, 153, 0.12), transparent),
    ${colors.background.default}
  `,
};

export const authCardSx = {
  width: "100%",
  borderRadius: "20px",
  border: `1px solid ${colors.border}`,
  background: `linear-gradient(165deg, ${colors.background.paper} 0%, ${colors.background.elevated} 100%)`,
  boxShadow: "0 24px 64px rgba(0, 0, 0, 0.4)",
  overflow: "hidden",
};

export const authTextFieldSx = {
  "& .MuiOutlinedInput-root": {
    color: colors.text.primary,
    backgroundColor: "rgba(15, 23, 42, 0.45)",
    borderRadius: "12px",
    "& fieldset": {
      borderColor: colors.border,
    },
    "&:hover fieldset": {
      borderColor: colors.primary.light,
    },
    "&.Mui-focused fieldset": {
      borderColor: colors.primary.main,
    },
  },
  "& .MuiInputLabel-root": {
    color: colors.text.muted,
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: colors.primary.main,
  },
};

export const authPrimaryButtonSx = {
  py: 1.45,
  borderRadius: "12px",
  fontWeight: 700,
  fontSize: "1rem",
  textTransform: "none",
  background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
  boxShadow: "0 8px 24px rgba(139, 92, 246, 0.25)",
  "&:hover": {
    background: "linear-gradient(135deg, #7C3AED, #DB2777)",
    transform: "translateY(-1px)",
    boxShadow: "0 12px 28px rgba(139, 92, 246, 0.35)",
  },
};

export const authLinkSx = {
  color: colors.primary.light,
  fontWeight: 600,
  textDecoration: "none",
  "&:hover": {
    color: colors.secondary.main,
  },
};

export const authCheckboxSx = {
  color: colors.primary.main,
  "&.Mui-checked": {
    color: colors.primary.main,
  },
};

export const roleCardSx = {
  height: "100%",
  borderRadius: "16px",
  border: `1px solid ${colors.border}`,
  background: "rgba(15, 23, 42, 0.35)",
  cursor: "pointer",
  transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
  "&:hover": {
    transform: "translateY(-6px)",
    borderColor: colors.primary.main,
    boxShadow: "0 16px 40px rgba(139, 92, 246, 0.22)",
  },
};
