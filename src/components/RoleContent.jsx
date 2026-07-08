import DashboardCards from "./DashboardCards";
import AdminDashboardMetrics from "./AdminDashboardMetrics";
import {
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

function RoleContent() {

    const role = localStorage.getItem("role");

    const dashboard = {

        Listener: [
            {
                title: "Discover Music",
                description: "Explore songs and artists.",
                path: DISCOVER_MUSIC
            },
            {
                title: "Playlists",
                description: "Manage your playlists.",
                path: PLAYLISTS
            },
            {
                title: "Favorites",
                description: "View your favourite songs.",
                path: FAVORITES
            }
        ],

        Artist: [
            {
                title: "Upload Music",
                description: "Upload new songs.",
                path: UPLOAD_MUSIC
            },
            {
                title: "My Songs",
                description: "Manage uploaded songs.",
                path: MY_SONGS
            },
            {
                title: "Analytics",
                description: "View song statistics.",
                path: ANALYTICS
            }
        ],

        Admin: [
    {
        title: "Users",
        description: "Manage all users.",
        path: USERS
    },
    {
        title: "Music",
        description: "Manage music library.",
        path: MUSIC
    },
    {
        title: "Reports",
        description: "View reports.",
        path: REPORTS
    }
],

        Moderator: [
            {
                title: "Reported Songs",
                description: "Review reported songs.",
                path: REPORTED_SONGS
            },
            {
                title: "Artists",
                description: "Manage artist accounts.",
                path: ARTISTS
            }
        ],
"Super Admin": [
    {
        title: "Users",
        description: "Manage all users.",
        path: USERS
    },
    {
        title: "Admin Management",
        description: "Manage admin accounts.",
        path: ADMINS
    },
    {
        title: "Permissions",
        description: "Manage permissions.",
        path: PERMISSIONS
    }
]
    };

if (role === "Admin" || role === "Super Admin") {

    return <AdminDashboardMetrics />;

}

return <DashboardCards cards={dashboard[role] || []} />;
}

export default RoleContent;