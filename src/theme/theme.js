import { createTheme } from "@mui/material/styles";
import { colors } from "./colors";
import typography from "./typography";

const theme = createTheme({
    palette: {
        mode: "dark",

        primary: {
            main: colors.primary.main,
        },

        secondary: {
            main: colors.secondary.main,
        },

        background: {
            default: colors.background.default,
            paper: colors.background.paper,
        },

        text: {
            primary: colors.text.primary,
            secondary: colors.text.secondary,
        },

        divider: colors.border,

        success: {
            main: colors.success,
        },

        warning: {
            main: colors.warning,
        },

        error: {
            main: colors.error,
        },

        info: {
            main: colors.info,
        },
    },

    typography,

    shape: {
        borderRadius: 14,
    },

    components: {

        MuiCssBaseline: {

            styleOverrides: {

                body: {
                    backgroundColor: colors.background.default,
                    color: colors.text.primary,
                    fontFamily: "Inter, sans-serif",
                    margin: 0,
                    padding: 0,
                    overflowX: "hidden",
                },

                "*": {
                    boxSizing: "border-box",
                },

                "*::-webkit-scrollbar": {
                    width: 8,
                    height: 8,
                },

                "*::-webkit-scrollbar-thumb": {
                    background: "#4B5563",
                    borderRadius: 12,
                },

                "*::-webkit-scrollbar-track": {
                    background: "transparent",
                },
            },
        },

        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                    backgroundColor: colors.background.paper,
                },
            },
        },

        MuiCard: {
            styleOverrides: {
                root: {
                    background: colors.background.paper,
                    borderRadius: 18,
                    border: `1px solid ${colors.border}`,
                    boxShadow: "0 8px 30px rgba(0,0,0,.18)",
                },
            },
        },

        MuiButton: {

            defaultProps: {
                disableElevation: true,
            },

            styleOverrides: {

                root: {
                    borderRadius: 12,
                    padding: "10px 22px",
                    textTransform: "none",
                    fontWeight: 600,
                    transition: ".25s",
                },

                containedPrimary: {
                    background:
                        "linear-gradient(135deg,#8B5CF6,#EC4899)",

                    "&:hover": {
                        transform: "translateY(-2px)",
                    },
                },
            },
        },

        MuiTextField: {

            styleOverrides: {

                root: {

                    "& .MuiOutlinedInput-root": {

                        borderRadius: 12,

                        background: colors.background.elevated,

                    },
                },
            },
        },

        MuiDrawer: {
            styleOverrides: {
                paper: {
                    backgroundColor: colors.background.sidebar,
                    borderRight: `1px solid ${colors.border}`,
                },
            },
        },

    },

});

export default theme;