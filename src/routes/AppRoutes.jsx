import DashboardLayout from "../components/DashboardLayout";
import { BrowserRouter, Routes, Route } from "react-router-dom";


// Authentication
import Login from "../pages/Login";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import ChangePassword from "../pages/ChangePassword";

// Dashboard
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";

// Auth Pages
import RoleSelection from "../pages/Auth/RoleSelection";
import ListenerRegister from "../pages/Auth/ListenerRegister";
import ArtistRegister from "../pages/Auth/ArtistRegister";

// Feature Pages
import AlbumManagement from "../pages/features/Artist/AlbumManagement";
import MySongs from "../pages/features/MySongs";
import Analytics from "../pages/features/Analytics";
import Browse from "../pages/features/Listener/Browse";
import DiscoverMusic from "../pages/features/DiscoverMusic";
import Playlists from "../pages/features/Playlists";
import Favorites from "../pages/features/Favorites";
import ArtistDetails from "../pages/features/Listener/ArtistDetails";
import History from "../pages/features/History";

import Music from "../pages/features/Music";
import Reports from "../pages/Admin/Reports";
import ReportedSongs from "../pages/moderator/Reports";
import Artists from "../pages/features/Artists";
import AlbumDetails from "../pages/features/Artist/AlbumDetails";
import PlaylistDetails from "../pages/features/PlaylistDetails";

// Protected Routes
import ProtectedRoute from "../components/ProtectedRoute";
import RoleProtectedRoute from "../components/RoleProtectedRoute";
import UserManagement from "../pages/Admin/UserManagement";
import PermissionManagement from "../pages/Admin/PermissionManagement";
import VerifyEmail from "../pages/Auth/VerifyEmail";
import MusicManagement from "../pages/Admin/MusicManagement";
// Route Constants
import {
    LOGIN,
    REGISTER,
    DASHBOARD,
    PROFILE,
    FORGOT_PASSWORD,
    RESET_PASSWORD,
    CHANGE_PASSWORD,
BROWSE,
    DISCOVER_MUSIC,
    PLAYLISTS,
        PLAYLIST_DETAILS,

    FAVORITES,
    ALBUMS,
    MY_SONGS,
    ANALYTICS,
    LIBRARY,
    HISTORY,

    USERS,
    MUSIC,
    REPORTS,
    REPORTED_SONGS,
    ARTISTS,

    ADMINS,
    PERMISSIONS
} from "../constants/route_constants";
import Library from "../pages/features/Library";
import AdminManagement from "../pages/Admin/AdminManagement";
function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Authentication */}

                <Route path={REGISTER} element={<RoleSelection />} />
                <Route
                    path="/register/listener"
                    element={<ListenerRegister />}
                />

                <Route
                    path="/register/artist"
                    element={<ArtistRegister />}
                />
                <Route
    path="/verify-email/:token"
    element={<VerifyEmail />}
/>
                <Route
                    path={LOGIN}
                    element={<Login />}
                />
<Route
    path="/users"
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Super Admin", "Admin"]}>
                <DashboardLayout>
                    <UserManagement />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
                <Route
                    path={FORGOT_PASSWORD}
                    element={<ForgotPassword />}
                />

                <Route
                    path={RESET_PASSWORD}
                    element={<ResetPassword />}
                />

                <Route
                    path={CHANGE_PASSWORD}
                    element={<ChangePassword />}
                />

                {/* Dashboard */}

                <Route
                    path={DASHBOARD}
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

<Route
    path={PROFILE}
    element={
        <ProtectedRoute>
            <DashboardLayout>
                <Profile />
            </DashboardLayout>
        </ProtectedRoute>
    }
/>
                {/* Listener */}
<Route
    path={BROWSE}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Listener", "Artist"]}>
                <DashboardLayout>
                    <Browse />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path={DISCOVER_MUSIC}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Listener", "Artist"]}>
                <DashboardLayout>
                    <DiscoverMusic />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path={FAVORITES}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Listener", "Artist"]}>
                <DashboardLayout>
                    <Favorites />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path={HISTORY}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute
                allowedRoles={["Listener", "Artist"]}
            >
                <DashboardLayout>
                    <History />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path={PLAYLIST_DETAILS}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Listener", "Artist"]}>
                <DashboardLayout>
                    <PlaylistDetails />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path={LIBRARY}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute
                allowedRoles={["Listener", "Artist"]}
            >
                <DashboardLayout>
                    <Library />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path={MY_SONGS}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Artist"]}>
                <DashboardLayout>
                    <MySongs />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path={ANALYTICS}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Artist"]}>
                <DashboardLayout>
                    <Analytics />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
                <Route
                    path={FAVORITES}
                    element={
                        <RoleProtectedRoute allowedRoles={["Listener"]}>
                            <Favorites />
                        </RoleProtectedRoute>
                    }
                />
                <Route
    path={PLAYLISTS}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Listener", "Artist"]}>
                <DashboardLayout>
                    <Playlists />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>

                {/* Artist */}
                <Route
    path="/artists/:id"
    element={
        <ProtectedRoute>
            <DashboardLayout>
                <ArtistDetails />
            </DashboardLayout>
        </ProtectedRoute>
    }
/>
                <Route
    path="/albums/:id"
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Artist"]}>
                <DashboardLayout>
                    <AlbumDetails />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path={ALBUMS}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Artist"]}>
                <DashboardLayout>
                    <AlbumManagement />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path="/albums/:id"
    element={
        <ProtectedRoute>
            <DashboardLayout>
                <AlbumDetails />
            </DashboardLayout>
        </ProtectedRoute>
    }
/>

                {/* Admin */}


                <Route
                    path={REPORTS}
                    element={
                        <RoleProtectedRoute allowedRoles={["Admin"]}>
                            <Reports />
                        </RoleProtectedRoute>
                    }
                />

                {/* Moderator */}

<Route
    path={REPORTED_SONGS}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute
                allowedRoles={["Moderator"]}
            >
                <DashboardLayout>
                    <ReportedSongs />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>


                {/* Super Admin */}

<Route
    path={PERMISSIONS}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Super Admin"]}>
                <DashboardLayout>
                    <PermissionManagement />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>

<Route
    path={ADMINS}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Super Admin"]}>
                <DashboardLayout>
                    <AdminManagement />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path={MUSIC}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Admin"]}>
                <DashboardLayout>
<MusicManagement />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path={REPORTS}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Admin"]}>
                <DashboardLayout>
                    <Reports />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path={REPORTED_SONGS}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Moderator"]}>
                <DashboardLayout>
                    <ReportedSongs />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
<Route
    path={ARTISTS}
    element={
        <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["Moderator"]}>
                <DashboardLayout>
                    <Artists />
                </DashboardLayout>
            </RoleProtectedRoute>
        </ProtectedRoute>
    }
/>
</Routes>

</BrowserRouter>
    );

}

export default AppRoutes;