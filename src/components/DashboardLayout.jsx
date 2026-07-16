import Box from "@mui/material/Box";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

function DashboardLayout({ children }) {
    return (
        <Box
            sx={{
                display: "flex",
                minHeight: "100vh",
                bgcolor: "background.default",
            }}
        >
            <Sidebar />

            <Box
                sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    minWidth: 0,

                    ml: {
                        md: "250px",
                    },

                    transition: "margin .25s ease",
                }}
            >
                <Header />

                <Box
                    component="main"
                    sx={{
                        flex: 1,

                        px: {
                            xs: 2,
                            sm: 3,
                            md: 4,
                        },

                        pt: 2,

                        pb: 3,

                        overflowX: "hidden",
                    }}
                >
                    <Box
                        sx={{
                            width: "100%",
                            maxWidth: 1400,
                            mx: "auto",
                        }}
                    >
                        {children}
                    </Box>
                </Box>

                <Footer />
            </Box>
        </Box>
    );
}

export default DashboardLayout;