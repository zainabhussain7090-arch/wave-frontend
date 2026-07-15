import {
    Avatar,
    Box,
    Typography,
    IconButton,
    Tooltip,
    Chip,
} from "@mui/material";

import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import GraphicEqRoundedIcon from "@mui/icons-material/GraphicEqRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";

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

    const today = new Date().toLocaleDateString(undefined, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });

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
        height: 80,
        width: "100%",
        px: 3,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        bgcolor: "#111827",
        borderBottom: "1px solid rgba(255,255,255,.08)",
        overflow: "hidden",
    }}
>
<Box
    sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        flex: 1,
        minWidth: 0,
    }}
>
                <Avatar
                    sx={{
                        bgcolor: "#6366F1",
                        width: 54,
                        height: 54,
                    }}
                >
                    <GraphicEqRoundedIcon />
                </Avatar>

                <Box>

                    <Typography
                        fontSize={25}
                        fontWeight={700}
                        color="white"
                    >
                        Wave Studio
                    </Typography>

                    <Box
                        display="flex"
                        alignItems="center"
                        gap={1}
                        mt={0.5}
                    >

                        <CalendarMonthRoundedIcon
                            sx={{
                                fontSize: 16,
                                color: "#94A3B8",
                            }}
                        />

                        <Typography
                            color="#94A3B8"
                            fontSize={13}
                        >
                            {today}
                        </Typography>

                    </Box>

                </Box>

            </Box>

<Box
    sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        flexShrink: 0,
    }}
>
                <Chip
                    label={role}
                    color="primary"
                    variant="outlined"
                />

                <Box
                    sx={{
                        textAlign: "right",
                    }}
                >

                    <Typography
                        color="white"
                        fontWeight={600}
                    >
                        {name}
                    </Typography>

                    <Typography
                        color="#94A3B8"
                        fontSize={13}
                    >
                        Welcome back
                    </Typography>

                </Box>

                <Avatar
                    sx={{
                        bgcolor: "#312E81",
                        width: 46,
                        height: 46,
                        fontWeight: 700,
                    }}
                >
                    {name.charAt(0).toUpperCase()}
                </Avatar>

                <Tooltip title="Logout">

                    <IconButton
                        onClick={handleLogout}
                        sx={{
                            bgcolor: "#EF4444",
                            color: "white",
                            transition: ".25s",

                            "&:hover": {
                                bgcolor: "#DC2626",
                                transform: "scale(1.08)",
                            },
                        }}
                    >

                        <LogoutRoundedIcon />

                    </IconButton>

                </Tooltip>

            </Box>

        </Box>

    );

}

export default Header;