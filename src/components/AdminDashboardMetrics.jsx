import {
    Grid,
    Paper,
    Typography,
    Dialog,
    DialogTitle,
    DialogContent,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    IconButton
} from "@mui/material";
import EditUserDialog from "./UserManagement/EditUserDialog";
import {
    useState,
    useEffect
} from "react";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import GroupIcon from "@mui/icons-material/Group";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import PeopleIcon from "@mui/icons-material/People";
import GraphicEqIcon from "@mui/icons-material/GraphicEq";
import HeadphonesIcon from "@mui/icons-material/Headphones";

import {
    getDashboardStats,
    getUsers,
    getUsersByRole
} from "../services/userService";
import ViewUserDialog from "./UserManagement/ViewUserDialog";

function AdminDashboardMetrics() {

    const [stats, setStats] = useState({

        totalUsers: 0,
        activeUsers: 0,
        inactiveUsers: 0,
        admins: 0,
        moderators: 0,
        artists: 0,
        listeners: 0

    });

    const [open, setOpen] = useState(false);

    const [roleUsers, setRoleUsers] = useState([]);

    const [selectedUser, setSelectedUser] = useState(null);

    const [openView, setOpenView] = useState(false);
const [openEdit, setOpenEdit] = useState(false);
    const [roleStats, setRoleStats] = useState({

        role: "",
        active: 0,
        inactive: 0

    });

    useEffect(() => {

        fetchStats();

    }, []);

    const fetchStats = async () => {

        try {

            const response = await getDashboardStats();

            setStats(response.data);

        }

        catch (error) {

            console.error(error);

        }

    };
        const handleViewUser = (user) => {

        setSelectedUser(user);

        setOpenView(true);

    };
const handleEditUser = (user) => {

    setSelectedUser(user);

    setOpenEdit(true);

};
    const handleCardClick = async (role) => {

        try {

if (role === "Users") {

    const response = await getUsers();

    setRoleStats({

        role: "Users"

    });

    setRoleUsers(response.data);

    setOpen(true);

    return;

}
            const apiRole = role.endsWith("s")
                ? role.slice(0, -1)
                : role;

            const response = await getUsersByRole(apiRole);

            setRoleStats({

                role

            });

            setRoleUsers(response.data);

            setOpen(true);

        }

        catch (error) {

            console.error(error);

        }

    };

    const metrics = [

        {
            title: "Users",
            value: stats.totalUsers,
            icon: (
                <GroupIcon
                    sx={{
                        fontSize: 45,
                        color: "#60a5fa"
                    }}
                />
            )
        },

        {
            title: "Admins",
            value: stats.admins,
            icon: (
                <AdminPanelSettingsIcon
                    sx={{
                        fontSize: 45,
                        color: "#fbbf24"
                    }}
                />
            )
        },

        {
            title: "Moderators",
            value: stats.moderators,
            icon: (
                <PeopleIcon
                    sx={{
                        fontSize: 45,
                        color: "#34d399"
                    }}
                />
            )
        },

        {
            title: "Artists",
            value: stats.artists,
            icon: (
                <GraphicEqIcon
                    sx={{
                        fontSize: 45,
                        color: "#f472b6"
                    }}
                />
            )
        },

        {
            title: "Listeners",
            value: stats.listeners,
            icon: (
                <HeadphonesIcon
                    sx={{
                        fontSize: 45,
                        color: "#a78bfa"
                    }}
                />
            )
        }

    ];
        return (

        <>

            <Typography
                variant="h4"
                fontWeight="bold"
                sx={{
                    mb: 4,
                    color: "#fff"
                }}
            >
                Dashboard Overview
            </Typography>

            <Grid container spacing={3}>

                {metrics.map((item, index) => (

                    <Grid
                        item
                        xs={12}
                        sm={6}
                        md={4}
                        lg={2.4}
                        key={index}
                    >

                        <Paper

                            elevation={8}

                            onClick={() => handleCardClick(item.title)}

                            sx={{

                                p: 3,

                                borderRadius: 4,

                                cursor: "pointer",

                                textAlign: "center",

                                minHeight: 190,

                                background:
                                    "linear-gradient(135deg,#1e293b,#334155)",

                                color: "#fff",

                                transition: ".3s",

                                "&:hover": {

                                    transform:
                                        "translateY(-8px)",

                                    boxShadow: 12,

                                    background:
                                        "linear-gradient(135deg,#2563eb,#1d4ed8)"

                                }

                            }}

                        >

                            {item.icon}

                            <Typography
                                variant="h6"
                                fontWeight="bold"
                                mt={2}
                            >
                                {item.title}
                            </Typography>

                            <Typography
                                variant="h2"
                                fontWeight="bold"
                                sx={{
                                    color: "#4ade80",
                                    mt: 2
                                }}
                            >
                                {item.value}
                            </Typography>

                        </Paper>

                    </Grid>

                ))}

            </Grid>
                        <Dialog
                open={open}
                onClose={() => setOpen(false)}
                fullWidth
                maxWidth="md"
            >

                <DialogTitle
                    sx={{
                        background:
                            "linear-gradient(135deg,#2563eb,#1d4ed8)",
                        color: "#fff",
                        fontWeight: "bold",
                        textAlign: "center"
                    }}
                >
                    {roleStats.role} Details
                </DialogTitle>

                <DialogContent sx={{ mt: 2 }}>

<Table>

    <TableHead>

        <TableRow>

            <TableCell>
                <b>Name</b>
            </TableCell>

            <TableCell>
                <b>Email</b>
            </TableCell>

            <TableCell>
                <b>Role</b>
            </TableCell>

            <TableCell>
                <b>Status</b>
            </TableCell>

            <TableCell>
                <b>Joined</b>
            </TableCell>

            <TableCell align="center">
                <b>View</b>
            </TableCell>

        </TableRow>

    </TableHead>

    <TableBody>

        {roleUsers.map((user) => (

            <TableRow key={user.id} hover>

                <TableCell>

                    {user.full_name}

                </TableCell>

                <TableCell>

                    {user.email}

                </TableCell>

                <TableCell>

                    {user.role?.role_name}

                </TableCell>

                <TableCell>

                    {user.status}

                </TableCell>

                <TableCell>

                    {new Date(user.created_at).toLocaleDateString()}

                </TableCell>

                <TableCell align="center">

                    <IconButton
                        color="primary"
                        onClick={() => handleViewUser(user)}
                    >

                        <VisibilityIcon />

                    </IconButton>

                </TableCell>

            </TableRow>

        ))}

    </TableBody>

</Table>
                </DialogContent>

            </Dialog>
                        <ViewUserDialog

                open={openView}

                handleClose={() => {

                    setOpenView(false);

                    setSelectedUser(null);

                }}

                user={selectedUser}

            />

        </>

    );

}

export default AdminDashboardMetrics;