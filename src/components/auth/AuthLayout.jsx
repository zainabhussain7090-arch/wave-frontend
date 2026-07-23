import { Box } from "@mui/material";
import { authPageSx } from "./authStyles";

export default function AuthLayout({ children, maxWidth = 440 }) {
  return (
    <Box sx={authPageSx}>
      <Box sx={{ width: "100%", maxWidth }}>{children}</Box>
    </Box>
  );
}
