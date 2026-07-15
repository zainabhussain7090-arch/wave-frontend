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
                width: "100%",
                bgcolor: "#0B1120",
                color: "#F8FAFC",
                overflow: "hidden",
            }}
        >

            <Sidebar />

<Box
    sx={{
        flex: 1,
        ml: {
            xs: 0,
            lg: "270px",
        },
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#0B1120",
        overflow: "hidden",
    }}
>

    <Header />

    <Box
        component="main"
        sx={{
            flex: 1,
            px: 4,
            py: 4,
            bgcolor: "#0B1120",
        }}
    >
        {children}
    </Box>

    <Footer />

</Box>

             </Box>

    );

}

export default DashboardLayout;