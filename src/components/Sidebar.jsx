import { Link, useNavigate } from "react-router-dom";

import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import LibraryMusicIcon from "@mui/icons-material/LibraryMusic";
import FavoriteIcon from "@mui/icons-material/Favorite";
import QueueMusicIcon from "@mui/icons-material/QueueMusic";
import UploadIcon from "@mui/icons-material/Upload";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import GroupIcon from "@mui/icons-material/Group";
import ReportIcon from "@mui/icons-material/Report";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import LogoutIcon from "@mui/icons-material/Logout";
import SecurityIcon from "@mui/icons-material/Security";
import {
    LOGIN,
    DASHBOARD,
    PROFILE,
    DISCOVER_MUSIC,
    PLAYLISTS,
    FAVORITES,
    UPLOAD_MUSIC,
    MY_SONGS,
    ANALYTICS,
    USERS,
    MUSIC,
    REPORTS,
    REPORTED_SONGS,
    ARTISTS,
    ADMINS,
    PERMISSIONS
} from "../constants/route_constants";

function Sidebar() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const menus = {

        Listener: [

            {
                title: "Dashboard",
                icon: <HomeIcon />,
                link: DASHBOARD
            },

            {
                title: "Profile",
                icon: <PersonIcon />,
                link: PROFILE
            },

            {
                title: "Discover Music",
                icon: <LibraryMusicIcon />,
                link: DISCOVER_MUSIC
            },

            {
                title: "Playlists",
                icon: <QueueMusicIcon />,
                link: PLAYLISTS
            },

            {
                title: "Favorites",
                icon: <FavoriteIcon />,
                link: FAVORITES
            }

        ],

        Artist: [

            {
                title: "Dashboard",
                icon: <HomeIcon />,
                link: DASHBOARD
            },

            {
                title: "Profile",
                icon: <PersonIcon />,
                link: PROFILE
            },

            {
                title: "Upload Music",
                icon: <UploadIcon />,
                link: UPLOAD_MUSIC
            },

            {
                title: "My Songs",
                icon: <LibraryMusicIcon />,
                link: MY_SONGS
            },

            {
                title: "Analytics",
                icon: <AnalyticsIcon />,
                link: ANALYTICS
            }

        ],

        Admin: [

            {
                title: "Dashboard",
                icon: <HomeIcon />,
                link: DASHBOARD
            },

            {
                title: "Profile",
                icon: <PersonIcon />,
                link: PROFILE
            },

            {
                title: "Users",
                icon: <GroupIcon />,
                link: USERS
            },

            {
                title: "Music",
                icon: <LibraryMusicIcon />,
                link: MUSIC
            },

            {
                title: "Reports",
                icon: <ReportIcon />,
                link: REPORTS
            }

        ],

        Moderator: [

            {
                title: "Dashboard",
                icon: <HomeIcon />,
                link: DASHBOARD
            },

            {
                title: "Profile",
                icon: <PersonIcon />,
                link: PROFILE
            },

            {
                title: "Reported Songs",
                icon: <ReportIcon />,
                link: REPORTED_SONGS
            },

            {
                title: "Artists",
                icon: <GroupIcon />,
                link: ARTISTS
            }

        ],

"Super Admin": [

    {
        title: "Dashboard",
        icon: <HomeIcon />,
        link: DASHBOARD
    },

    {
        title: "Profile",
        icon: <PersonIcon />,
        link: PROFILE
    },

    {
        title: "User Management",
        icon: <GroupIcon />,
        link: USERS
    },

    {
        title: "Admin Management",
        icon: <AdminPanelSettingsIcon />,
        link: ADMINS
    },

    {
        title: "Permissions",
        icon: <SecurityIcon />,
        link: PERMISSIONS
    }

]
    };


    return (

        <div
            style={{
                width: "240px",
                height: "100vh",
                background: "#181818",
                color: "white",
                position: "fixed",
                left: 0,
                top: 0,
                padding: "20px",
                borderRight: "1px solid #2A2A2A"
            }}
        >

            <h2
                style={{
                    textAlign: "center",
                    marginBottom: "30px",
                    color: "#1DB954"
                }}
            >
                🎵 WAVE
            </h2>

            {menus[role]?.map((item, index) => (

                <Link
                    key={index}
                    to={item.link}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        color: "white",
                        textDecoration: "none",
                        padding: "12px 15px",
                        borderRadius: "10px",
                        marginBottom: "10px",
                        transition: "0.3s"
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#1DB954";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                    }}
                >
                    {item.icon}
                    {item.title}
                </Link>

            ))}


        </div>

    );

}

export default Sidebar;