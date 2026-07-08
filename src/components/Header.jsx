import {
    Avatar,
    Box,
    Typography,
    IconButton,
    Tooltip
} from "@mui/material";

import LogoutIcon from "@mui/icons-material/Logout";
import MusicNoteIcon from "@mui/icons-material/MusicNote";

import { useNavigate } from "react-router-dom";

function Header() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");
    const name = localStorage.getItem("full_name") || "User";

    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };

    return (

        <Box
            sx={{
                background: "#1DB954",
                px: 4,
                py: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: 3
            }}
        >

            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2
                }}
            >

                <MusicNoteIcon
                    sx={{
                        color: "#7C3AED",
                        fontSize: 35
                    }}
                />

                <Box>

                    <Typography
                        variant="h5"
                        fontWeight="bold"
                        color="white"
                    >
                        Welcome Back 👋
                    </Typography>

                    <Typography
                        variant="body2"
                        color="white"
                        sx={{
                            opacity: 0.9
                        }}
                    >
                        {name} • {role}
                    </Typography>

                </Box>

            </Box>

            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2
                }}
            >

                <Avatar
                    sx={{
                        width: 42,
                        height: 42,
                        bgcolor: "#ffffff",
                        color: "#1DB954",
                        fontWeight: "bold"
                    }}
                >
                    {name.charAt(0).toUpperCase()}
                </Avatar>

                <Tooltip title="Logout">

                    <IconButton
                        onClick={logout}
                        sx={{
                            color: "white",
                            backgroundColor: "rgba(255,255,255,0.15)",

                            "&:hover": {

                                backgroundColor: "#ef4444"

                            }

                        }}
                    >

                        <LogoutIcon />

                    </IconButton>

                </Tooltip>

            </Box>

        </Box>

    );

}

export default Header;