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
import UploadMusic from "../pages/features/UploadMusic";
import MySongs from "../pages/features/MySongs";
import Analytics from "../pages/features/Analytics";

import DiscoverMusic from "../pages/features/DiscoverMusic";
import Playlists from "../pages/features/Playlists";
import Favorites from "../pages/features/Favorites";

import Music from "../pages/features/Music";
import Reports from "../pages/Admin/Reports";
import ReportedSongs from "../pages/features/ReportedSongs";
import Artists from "../pages/features/Artists";


// Protected Routes
import ProtectedRoute from "../components/ProtectedRoute";
import RoleProtectedRoute from "../components/RoleProtectedRoute";
import UserManagement from "../pages/Admin/UserManagement";
import PermissionManagement from "../pages/Admin/PermissionManagement";
// Route Constants
import {
    LOGIN,
    REGISTER,
    DASHBOARD,
    PROFILE,
    FORGOT_PASSWORD,
    RESET_PASSWORD,
    CHANGE_PASSWORD,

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
                    path={DISCOVER_MUSIC}
                    element={
                        <RoleProtectedRoute allowedRoles={["Listener"]}>
                            <DiscoverMusic />
                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path={PLAYLISTS}
                    element={
                        <RoleProtectedRoute allowedRoles={["Listener"]}>
                            <Playlists />
                        </RoleProtectedRoute>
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

                {/* Artist */}

                <Route
                    path={UPLOAD_MUSIC}
                    element={
                        <RoleProtectedRoute allowedRoles={["Artist"]}>
                            <UploadMusic />
                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path={MY_SONGS}
                    element={
                        <RoleProtectedRoute allowedRoles={["Artist"]}>
                            <MySongs />
                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path={ANALYTICS}
                    element={
                        <RoleProtectedRoute allowedRoles={["Artist"]}>
                            <Analytics />
                        </RoleProtectedRoute>
                    }
                />

                {/* Admin */}


                <Route
                    path={MUSIC}
                    element={
                        <RoleProtectedRoute allowedRoles={["Admin"]}>
                            <Music />
                        </RoleProtectedRoute>
                    }
                />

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
                        <RoleProtectedRoute allowedRoles={["Moderator"]}>
                            <ReportedSongs />
                        </RoleProtectedRoute>
                    }
                />

                <Route
                    path={ARTISTS}
                    element={
                        <RoleProtectedRoute allowedRoles={["Moderator"]}>
                            <Artists />
                        </RoleProtectedRoute>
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

</Routes>

</BrowserRouter>
    );

}

export default AppRoutes;