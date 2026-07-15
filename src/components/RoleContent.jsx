import { useSelector } from "react-redux";

import DashboardCards from "./DashboardCards";
import AdminDashboardMetrics from "./AdminDashboardMetrics";

import {
    BROWSE,
    DISCOVER_MUSIC,
    PLAYLISTS,
    FAVORITES,

    MY_SONGS,
    ANALYTICS,
    USERS,
    MUSIC,
    REPORTS,
    REPORTED_SONGS,
    ARTISTS,
    ADMINS,
    PERMISSIONS,
} from "../constants/route_constants";

function RoleContent() {

    const role = useSelector((state) => state.auth.user?.role);

    const dashboard = {

        Listener: [
                {
        title: "Browse",
        description: "Discover albums, artists and trending music.",
        path: BROWSE,
    },

            {
                title: "Discover Music",
                description: "Browse the latest songs, albums and artists.",
                path: DISCOVER_MUSIC,
            },
            {
                title: "Playlists",
                description: "Create and manage your playlists.",
                path: PLAYLISTS,
            },
            {
                title: "Favorites",
                description: "Access your favourite songs instaantly.",
                path: FAVORITES,
            },
        ],

        Artist: [
            {
                title: "My Songs",
                description: "Edit, publish and manage your songs.",
                path: MY_SONGS,
            },
            {
                title: "Analytics",
                description: "Track plays and listener engagement.",
                path: ANALYTICS,
            },
        ],

        Moderator: [
            {
                title: "Reported Songs",
                description: "Review songs reported by listeners.",
                path: REPORTED_SONGS,
            },
            {
                title: "Artists",
                description: "Manage artist profiles and content.",
                path: ARTISTS,
            },
        ],

        Admin: [
            {
                title: "Users",
                description: "Manage all platform users.",
                path: USERS,
            },
            {
                title: "Music",
                description: "Manage albums and songs.",
                path: MUSIC,
            },
            {
                title: "Reports",
                description: "Review user reports and moderation requests.",
                path: REPORTS,
            },
        ],

        "Super Admin": [
            {
                title: "Users",
                description: "Manage all users.",
                path: USERS,
            },
            {
                title: "Admin Management",
                description: "Create and manage administrator accounts.",
                path: ADMINS,
            },
            {
                title: "Permissions",
                description: "Configure roles and permissions.",
                path: PERMISSIONS,
            },
            {
                title: "Reports",
                description: "Review platform reports.",
                path: REPORTS,
            },
        ],
    };

    if (role === "Admin" || role === "Super Admin") {
        return <AdminDashboardMetrics />;
    }

    return (
        <DashboardCards
            cards={dashboard[role] || []}
        />
    );
}

export default RoleContent;