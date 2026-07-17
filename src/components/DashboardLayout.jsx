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
        }}
      >
        <Box
          sx={{
            borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
          }}
        >
          <Header />
        </Box>

        <Box
          component="main"
          sx={{
            flex: 1,
            overflowY: "auto",
            px: {
              xs: 2,
              sm: 3,
              md: 4,
            },
            py: 3,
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

        <Box
          sx={{
            borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          }}
        >
          <Footer />
        </Box>
      </Box>
    </Box>
  );
}

export default DashboardLayout;
