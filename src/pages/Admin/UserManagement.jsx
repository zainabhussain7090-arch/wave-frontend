import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import {
    Box,
    Typography,
    Button,
    TextField,
    IconButton,
    Chip,
    Snackbar,
    Alert,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    CircularProgress
    

} from "@mui/material";
import EditUserDialog from "../../components/UserManagement/EditUserDialog";
import ViewUserDialog from "../../components/UserManagement/ViewUserDialog";

import { DataGrid } from "@mui/x-data-grid";

import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import {
    getUsers,
    updateUser,
    updateUserStatus,
    deleteUser,
    bulkDeleteUsers
} from "../../services/userService";
function UserManagement() {
const loggedInUser = useSelector(
    (state) => state.auth.user
);

const loggedInRole = loggedInUser?.role;

const loggedInUserId = loggedInUser?.id;
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [selectedRows, setSelectedRows] = useState([]);

    const [search, setSearch] = useState("");

    const [selectedUser, setSelectedUser] = useState(null);

    const [openView, setOpenView] = useState(false);

    const [openEdit, setOpenEdit] = useState(false);

    const [openDelete, setOpenDelete] = useState(false);

    const [snackbar, setSnackbar] = useState({

        open: false,
        severity: "success",
        message: ""

    });

    // =====================
    // Fetch Users
    // =====================

    const fetchUsers = async () => {

        try {

            setLoading(true);

            const response = await getUsers();

            setUsers(response.data);

            setFilteredUsers(response.data);

        } catch (error) {

            setSnackbar({

                open: true,
                severity: "error",
                message: error.response?.data?.message || "Failed to fetch users."

            });

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchUsers();

    }, []);

    // =====================
    // Search
    // =====================

    useEffect(() => {

        const keyword = search.toLowerCase();

        const filtered = users.filter((user) =>

            user.full_name.toLowerCase().includes(keyword) ||

            user.email.toLowerCase().includes(keyword)

        );

        setFilteredUsers(filtered);

    }, [search, users]);

    // =====================
    // View
    // =====================

    const handleView = (user) => {

        setSelectedUser(user);

        setOpenView(true);

    };

    // =====================
    // Edit
    // =====================

const handleEdit = (user) => {

// Super Admin cannot edit their own role
    if (
        loggedInRole === "Super Admin" &&
        user.id === loggedInUserId
    ) {

        alert("You cannot edit your own account.");

        return;

    }

    setSelectedUser(user);

    setOpenEdit(true);

};
const handleSave = async (data) => {

    try {

        await updateUser(selectedUser.id, data);

        await fetchUsers();

        handleCloseEdit();

        setSnackbar({

            open: true,

            severity: "success",

            message: "User updated successfully."

        });

        window.location.reload();

    } catch (error) {

        setSnackbar({

            open: true,

            severity: "error",

            message:
                error.response?.data?.message ||
                "Unable to update user."

        });

    }

};
const handleBulkDelete = async () => {

    if (selectedRows.length === 0) {

        return;

    }

    try {

        await bulkDeleteUsers(selectedRows);

        await fetchUsers();

        setSelectedRows([]);

        setSnackbar({

            open: true,

            severity: "success",

            message: "Selected users deleted successfully."

        });

        window.location.reload();

    }

    catch (error) {

        setSnackbar({

            open: true,

            severity: "error",

            message:
                error.response?.data?.message ||
                "Bulk delete failed."

        });

    }

};
// =====================
    // Delete
    // =====================

    const handleDelete = (user) => {

        setSelectedUser(user);

        setOpenDelete(true);

    };
const confirmDelete = async () => {

    try {

        await deleteUser(selectedUser.id);

        await fetchUsers();

        setOpenDelete(false);

        setSnackbar({

            open: true,
            severity: "success",
            message: "User deleted successfully."

        });

        window.location.reload();

    } catch (error) {

        setSnackbar({

            open: true,
            severity: "error",
            message:
                error.response?.data?.message ||
                "Delete failed."

        });

    }

};
        // =====================
    // DataGrid Columns
    // =====================

    const columns = [
        {
            field: "id",
            headerName: "ID",
            width: 80
        },
        {
            field: "full_name",
            headerName: "Full Name",
            flex: 1,
            minWidth: 180
        },
        {
            field: "email",
            headerName: "Email",
            flex: 1,
            minWidth: 220
        },
        {
            field: "address",
            headerName: "Address",
            flex: 1,
            minWidth: 180
        },
        {
            field: "role",
            headerName: "Role",
            width: 150,
            renderCell: (params) => (
                params.row.role?.role_name || "-"
            )
        },
        {
            field: "status",
            headerName: "Status",
            width: 140,
            renderCell: (params) => {

                let color = "default";

                if (params.value === "Active") color = "success";
                else if (params.value === "Inactive") color = "warning";
                else if (params.value === "Suspended") color = "error";

                return (
                    <Chip
                        label={params.value}
                        color={color}
                        size="small"
                    />
                );
            }
        },
        {
            field: "actions",
            headerName: "Actions",
            width: 170,
            sortable: false,
            renderCell: (params) => (
                <>
<IconButton
    color="primary"
    sx={{
        bgcolor: "background.default",

        "&:hover": {
            bgcolor: "action.hover",
        },
    }}
                        onClick={() => handleView(params.row)}
                    >
                        <VisibilityIcon />
                    </IconButton>
<IconButton
    color="primary"
    sx={{
        bgcolor: "background.default",

        "&:hover": {
            bgcolor: "action.hover",
        },
    }}
                        onClick={() => handleEdit(params.row)}
                    >
                        <EditIcon />
                    </IconButton>
<IconButton
    color="primary"
    sx={{
        bgcolor: "background.default",

        "&:hover": {
            bgcolor: "action.hover",
        },
    }}
                        onClick={() => handleDelete(params.row)}
                    >
                        <DeleteIcon />
                    </IconButton>
                </>
            )
        }
    ];

    return (
        <Box p={3}>

<Box mb={3}>

    <Typography
        variant="h4"
        fontWeight={700}
    >
        User Management
    </Typography>

    <Typography
        color="text.secondary"
    >
        Manage users, roles and account status.
    </Typography>

</Box>
            <Box
                display="flex"
                justifyContent="space-between"
                mb={2}
            >
<Button
    variant="contained"
    sx={{
    borderRadius: 3,
}}
    color="error"
    disabled={selectedRows.length === 0}
    onClick={handleBulkDelete}
>
    Delete Selected
</Button>
                <TextField
                    label="Search User..."
                    size="small"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
sx={{
    width: {
        xs: "100%",
        md: 350,
    },
}}
/>

            </Box>

            {loading ? (
<Box
    display="flex"
    justifyContent="space-between"
    alignItems="center"
    flexWrap="wrap"
    gap={2}
    mb={3}
>
                
                    <CircularProgress />
                </Box>

            ) : (
<Box
    sx={{
        bgcolor: "background.paper",
        borderRadius: 4,
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
    }}
>

<DataGrid
                rows={filteredUsers}
    columns={columns}

    checkboxSelection

    disableRowSelectionOnClick

    rowSelectionModel={{
        type: "include",
        ids: new Set(selectedRows)
    }}

    onRowSelectionModelChange={(newSelection) => {
        setSelectedRows([...newSelection.ids]);
    }}

    autoHeight

    pageSizeOptions={[5, 10, 20]}
/>
</Box>
            )}
                        {/* View User */}
            <ViewUserDialog
                open={openView}
                handleClose={() => setOpenView(false)}
                user={selectedUser}
            />

            {/* Edit User */}
            <EditUserDialog
                open={openEdit}
                handleClose={() => setOpenEdit(false)}
                user={selectedUser}
                handleSave={handleSave}
            />

            {/* Delete Confirmation */}
            <Dialog
                open={openDelete}
                onClose={() => setOpenDelete(false)}
            >
                <DialogTitle>
                    Delete User
                </DialogTitle>

                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete{" "}
                        <strong>{selectedUser?.full_name}</strong>?
                    </DialogContentText>
                </DialogContent>

                <DialogActions>
                    <Button
                        onClick={() => setOpenDelete(false)}
                    >
                        Cancel
                    </Button>

                    <Button
                        color="error"
                        variant="contained"
                        onClick={confirmDelete}
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() =>
                    setSnackbar({
                        ...snackbar,
                        open: false
                    })
                }
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right"
                }}
            >
                <Alert
                    severity={snackbar.severity}
                    onClose={() =>
                        setSnackbar({
                            ...snackbar,
                            open: false
                        })
                    }
                    variant="filled"
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>

        </Box>
    );
}

export default UserManagement;