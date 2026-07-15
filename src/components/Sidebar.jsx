import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import {
    Box,
    Typography,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import LibraryMusicIcon from "@mui/icons-material/LibraryMusic";
import FavoriteIcon from "@mui/icons-material/Favorite";
import QueueMusicIcon from "@mui/icons-material/QueueMusic";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import GroupIcon from "@mui/icons-material/Group";
import ReportIcon from "@mui/icons-material/Report";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import SecurityIcon from "@mui/icons-material/Security";
import GraphicEqRoundedIcon from "@mui/icons-material/GraphicEqRounded";
import AlbumIcon from "@mui/icons-material/Album";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import {
    DASHBOARD,
    PROFILE,
    LIBRARY,
    DISCOVER_MUSIC,
    PLAYLISTS,
    FAVORITES,
    ANALYTICS,
    USERS,
    MUSIC,
    REPORTS,
    REPORTED_SONGS,
    ARTISTS,
    ADMINS,
    PERMISSIONS,
    ALBUMS,
    HISTORY,
} from "../constants/route_constants";

function Sidebar() {

    const location = useLocation();

    const role = useSelector(
        (state) => state.auth.user?.role
    );

    const menus = {

        Listener: [

            {
                title: "Dashboard",
                icon: <HomeIcon />,
                link: DASHBOARD,
            },

            {
                title: "Profile",
                icon: <PersonIcon />,
                link: PROFILE,
            },

            {
                title: "Discover Music",
                icon: <LibraryMusicIcon />,
                link: DISCOVER_MUSIC,
            },

            {
                title: "Library",
                icon: <LibraryMusicIcon />,
                link: LIBRARY,
            },
            {
                title: "History",
                icon: <HistoryRoundedIcon />,
                link: HISTORY,
            },
            {
                title: "Playlists",
                icon: <QueueMusicIcon />,
                link: PLAYLISTS,
            },

            {
                title: "Favorites",
                icon: <FavoriteIcon />,
                link: FAVORITES,
            },

        ],
        Artist: [

            {
                title: "Dashboard",
                icon: <HomeIcon />,
                link: DASHBOARD,
            },

            {
                title: "Profile",
                icon: <PersonIcon />,
                link: PROFILE,
            },

            {
                title: "Discover Music",
                icon: <LibraryMusicIcon />,
                link: DISCOVER_MUSIC,
            },

            {
                title: "Library",
                icon: <LibraryMusicIcon />,
                link: LIBRARY,
            },

            {
                title: "History",
                icon: <HistoryRoundedIcon />,
                link: HISTORY,
            },

            {
                title: "Playlists",
                icon: <QueueMusicIcon />,
                link: PLAYLISTS,
            },

            {
                title: "Favorites",
                icon: <FavoriteIcon />,
                link: FAVORITES,
            },


            {
                title: "Albums",
                icon: <AlbumIcon />,
                link: ALBUMS,
            },

            {
                title: "Analytics",
                icon: <AnalyticsIcon />,
                link: ANALYTICS,
            },

        ],
        Admin: [

            {
                title: "Dashboard",
                icon: <HomeIcon />,
                link: DASHBOARD,
            },

            {
                title: "Profile",
                icon: <PersonIcon />,
                link: PROFILE,
            },

            {
                title: "Users",
                icon: <GroupIcon />,
                link: USERS,
            },

            {
                title: "Music",
                icon: <LibraryMusicIcon />,
                link: MUSIC,
            },

            {
                title: "Reports",
                icon: <ReportIcon />,
                link: REPORTS,
            },

        ],

        Moderator: [

            {
                title: "Dashboard",
                icon: <HomeIcon />,
                link: DASHBOARD,
            },

            {
                title: "Profile",
                icon: <PersonIcon />,
                link: PROFILE,
            },

            {
                title: "Reported Songs",
                icon: <ReportIcon />,
                link: REPORTED_SONGS,
            },

            {
                title: "Artists",
                icon: <GroupIcon />,
                link: ARTISTS,
            },

        ],

        "Super Admin": [

            {
                title: "Dashboard",
                icon: <HomeIcon />,
                link: DASHBOARD,
            },

            {
                title: "Profile",
                icon: <PersonIcon />,
                link: PROFILE,
            },

            {
                title: "User Management",
                icon: <GroupIcon />,
                link: USERS,
            },

            {
                title: "Admin Management",
                icon: <AdminPanelSettingsIcon />,
                link: ADMINS,
            },

            {
                title: "Permissions",
                icon: <SecurityIcon />,
                link: PERMISSIONS,
            },

        ],

    };

    return (
        <Box
            sx={{
                width: 260,
                position: "fixed",
                left: 0,
                top: 0,
                bottom: 0,
                bgcolor: "#0F172A",
                borderRight: "1px solid rgba(255,255,255,.08)",
                display: "flex",
                flexDirection: "column",
                px: 3,
                py: 2,
            }}
        >

            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    mb: 1,
                    overflow: "hidden",
                }}
            >

                <GraphicEqRoundedIcon
                    sx={{
                        color: "#6366F1",
                        fontSize: 34,
                    }}
                />

                <Typography
                    fontWeight={700}
                    fontSize={24}
                    color="white"
                >
                    Wave Studio
                </Typography>

            </Box>

            <Typography
                sx={{
                    color: "#94A3B8",
                    fontSize: 13,
                    mb: 3,
                    ml: 0.5,
                }}
            >
                {role}
            </Typography>

            <Divider
                sx={{
                    borderColor: "rgba(255,255,255,.08)",
                    mb: 2,
                }}
            />

            <List
                sx={{
                    flex: 1,
                    overflowY: "auto",
                    pr: 1,

                    "&::-webkit-scrollbar": {
                        width: 6,
                    },

                    "&::-webkit-scrollbar-thumb": {
                        background: "#374151",
                        borderRadius: 10,
                    },
                }}
            >

                {menus[role]?.map((item) => {

                    const active = location.pathname === item.link;

                    return (

                        <ListItemButton
                            key={item.title}
                            component={Link}
                            to={item.link}
                            sx={{
                                borderRadius: 3,
                                mb: 1,
                                color: active ? "#fff" : "#CBD5E1",

                                bgcolor: active
                                    ? "rgba(99,102,241,.18)"
                                    : "transparent",

                                borderLeft: active
                                    ? "4px solid #6366F1"
                                    : "4px solid transparent",

                                transition: "all .25s ease",

                                "&:hover": {
                                    bgcolor: "rgba(99,102,241,.12)",
                                    transform: "translateX(4px)",
                                    color: "#fff",
                                },
                            }}
                        >

                            <ListItemIcon
                                sx={{
                                    color: "inherit",
                                    minWidth: 40,
                                }}
                            >
                                {item.icon}
                            </ListItemIcon>

                            <ListItemText primary={item.title} />

                        </ListItemButton>

                    );

                })}

            </List>

            <Divider
                sx={{
                    borderColor: "rgba(255,255,255,.08)",
                    my: 2,
                }}
            />

            <Typography
                align="center"
                color="#64748B"
                fontSize={12}
            >
                © 2026 Wave
            </Typography>

        </Box>

    );

}

export default Sidebar;