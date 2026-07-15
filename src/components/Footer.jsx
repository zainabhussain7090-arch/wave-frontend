import { Box, Typography } from "@mui/material";

function Footer() {

    return (

        <Box
            component="footer"
            sx={{
                height: 60,
                flexShrink: 0,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#0F172A",
                borderTop: "1px solid rgba(255,255,255,.08)",
            }}
        >

            <Typography
                color="#94A3B8"
                fontSize={14}
            >
                © 2026 Wave Music Platform • Built with React, Node.js & MySQL
            </Typography>

        </Box>

    );

}

export default Footer;