import {
    Avatar,
    Box,
    Chip,
    IconButton,
    Tooltip,
    Typography,
} from "@mui/material";

import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { logoutSuccess } from "../redux/slices/authSlice";
import { logout } from "../services/authService";

function Header() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const user = useSelector((state) => state.auth.user);

    const name = user?.full_name || "User";
    const role = user?.role || "";

    const handleLogout = async () => {
        try {
            await logout(user?.email);
        } catch (e) {
            console.error(e);
        }

        dispatch(logoutSuccess());
        navigate("/login");
    };

    return (
        <Box
            sx={{
                height: 64,
                px: { xs: 2, md: 4 },
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                bgcolor: "background.default",
                borderBottom: (theme) =>
                    `1px solid ${theme.palette.divider}`,
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                }}
            >
                <Chip
                    label={role}
                    color="primary"
                    variant="outlined"
                    size="small"
                />

                <Box
                    sx={{
                        textAlign: "right",
                    }}
                >
                    <Typography
                        fontWeight={600}
                        fontSize={15}
                    >
                        {name}
                    </Typography>

                    <Typography
                        variant="caption"
                        color="text.secondary"
                    >
                        Welcome back
                    </Typography>
                </Box>

                <Avatar
                    sx={{
                        bgcolor: "primary.main",
                        width: 40,
                        height: 40,
                        fontWeight: 700,
                    }}
                >
                    {name.charAt(0).toUpperCase()}
                </Avatar>

                <Tooltip title="Logout">
                    <IconButton
                        onClick={handleLogout}
                        sx={{
                            bgcolor: "error.main",
                            color: "#fff",
                            width: 40,
                            height: 40,

                            "&:hover": {
                                bgcolor: "error.dark",
                            },
                        }}
                    >
                        <LogoutRoundedIcon fontSize="small" />
                    </IconButton>
                </Tooltip>
            </Box>
        </Box>
    );
}

export default Header;