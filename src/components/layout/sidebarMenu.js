import {
    DASHBOARD,
    PROFILE,
    DISCOVER_MUSIC,
    LIBRARY,
    HISTORY,
    PLAYLISTS,
    FAVORITES,
    ALBUMS,
    MY_SONGS,
    ANALYTICS,
    USERS,
    MUSIC,
    REPORTS,
    REPORTED_SONGS,
    ARTISTS,
    ADMINS,
    PERMISSIONS,
} from "../../constants/route_constants";

import {
    HomeRounded,
    PersonRounded,
    ExploreRounded,
    LibraryMusicRounded,
    HistoryRounded,
    QueueMusicRounded,
    FavoriteRounded,
    AlbumRounded,
    GraphicEqRounded,
    AnalyticsRounded,
    GroupRounded,
    ReportRounded,
    AdminPanelSettingsRounded,
    SecurityRounded,
} from "@mui/icons-material";

export const sidebarMenu = {
    Listener: [
        {
            section: "MAIN",
            items: [
                {
                    title: "Dashboard",
                    icon: HomeRounded,
                    path: DASHBOARD,
                },
                {
                    title: "Discover",
                    icon: ExploreRounded,
                    path: DISCOVER_MUSIC,
                },
                {
                    title: "Library",
                    icon: LibraryMusicRounded,
                    path: LIBRARY,
                },
                {
                    title: "History",
                    icon: HistoryRounded,
                    path: HISTORY,
                },
                {
                    title: "Playlists",
                    icon: QueueMusicRounded,
                    path: PLAYLISTS,
                },
                {
                    title: "Favorites",
                    icon: FavoriteRounded,
                    path: FAVORITES,
                },
            ],
        },
        {
            section: "ACCOUNT",
            items: [
                {
                    title: "Profile",
                    icon: PersonRounded,
                    path: PROFILE,
                },
            ],
        },
    ],

    Artist: [
        {
            section: "MAIN",
            items: [
                {
                    title: "Dashboard",
                    icon: HomeRounded,
                    path: DASHBOARD,
                },
                {
                    title: "Discover",
                    icon: ExploreRounded,
                    path: DISCOVER_MUSIC,
                },
                {
                    title: "Library",
                    icon: LibraryMusicRounded,
                    path: LIBRARY,
                },
                {
                    title: "History",
                    icon: HistoryRounded,
                    path: HISTORY,
                },
                {
                    title: "Playlists",
                    icon: QueueMusicRounded,
                    path: PLAYLISTS,
                },
                {
                    title: "Favorites",
                    icon: FavoriteRounded,
                    path: FAVORITES,
                },
            ],
        },
        {
            section: "CONTENT",
            items: [
                {
                    title: "Albums",
                    icon: AlbumRounded,
                    path: ALBUMS,
                },
                {
                    title: "My Songs",
                    icon: GraphicEqRounded,
                    path: MY_SONGS,
                },
                {
                    title: "Analytics",
                    icon: AnalyticsRounded,
                    path: ANALYTICS,
                },
            ],
        },
        {
            section: "ACCOUNT",
            items: [
                {
                    title: "Profile",
                    icon: PersonRounded,
                    path: PROFILE,
                },
            ],
        },
    ],

    Admin: [
        {
            section: "MAIN",
            items: [
                {
                    title: "Dashboard",
                    icon: HomeRounded,
                    path: DASHBOARD,
                },
                {
                    title: "Users",
                    icon: GroupRounded,
                    path: USERS,
                },
                {
                    title: "Music",
                    icon: LibraryMusicRounded,
                    path: MUSIC,
                },
                {
                    title: "Reports",
                    icon: ReportRounded,
                    path: REPORTS,
                },
                {
                    title: "Profile",
                    icon: PersonRounded,
                    path: PROFILE,
                },
            ],
        },
    ],

    Moderator: [
        {
            section: "MAIN",
            items: [
                {
                    title: "Dashboard",
                    icon: HomeRounded,
                    path: DASHBOARD,
                },
                {
                    title: "Reported Songs",
                    icon: ReportRounded,
                    path: REPORTED_SONGS,
                },
                {
                    title: "Artists",
                    icon: GroupRounded,
                    path: ARTISTS,
                },
                {
                    title: "Profile",
                    icon: PersonRounded,
                    path: PROFILE,
                },
            ],
        },
    ],

    "Super Admin": [
        {
            section: "MAIN",
            items: [
                {
                    title: "Dashboard",
                    icon: HomeRounded,
                    path: DASHBOARD,
                },
                {
                    title: "User Management",
                    icon: GroupRounded,
                    path: USERS,
                },
                {
                    title: "Admin Management",
                    icon: AdminPanelSettingsRounded,
                    path: ADMINS,
                },
                {
                    title: "Permissions",
                    icon: SecurityRounded,
                    path: PERMISSIONS,
                },
                {
                    title: "Profile",
                    icon: PersonRounded,
                    path: PROFILE,
                },
            ],
        },
    ],
};