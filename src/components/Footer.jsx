import { Box, Typography } from "@mui/material";

function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                height: 40,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                px: { xs: 2, md: 4 },

                bgcolor: "background.paper",

                borderTop: (theme) =>
                    `1px solid ${theme.palette.divider}`,
            }}
        >
            <Typography
                variant="caption"
                color="text.secondary"
            >
                © 2026 Wave Music Platform
            </Typography>

            <Typography
                variant="caption"
                color="text.secondary"
            >
                React • Node.js • MySQL
            </Typography>
        </Box>
    );
}

export default Footer;