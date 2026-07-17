import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    setUsers,
    addUser,
    updateUserState,
    deleteUserState
} from "../../redux/slices/adminSlice";
import {
    getUsers,
    updateUser,
    deleteUser
} from "../../services/userService";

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
import { getAdmins } from "../../services/adminService";
import AddAdminDialog from "./AddAdminDialog";
import { createAdmin } from "../../services/adminService";
import { DataGrid } from "@mui/x-data-grid";

import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";


import EditUserDialog from "../../components/UserManagement/EditUserDialog";
import ViewUserDialog from "../../components/UserManagement/ViewUserDialog";
function AdminManagement() {
const dispatch = useDispatch();


const reduxUsers = useSelector((state) => state.admin.users);

const [filteredUsers, setFilteredUsers] = useState([]);


const [loading, setLoading] = useState(true);

const [search, setSearch] = useState("");

const [selectedUser, setSelectedUser] = useState(null);

const [openView, setOpenView] = useState(false);
const [openEdit, setOpenEdit] = useState(false);
const [openDelete, setOpenDelete] = useState(false);
const [openAddAdmin, setOpenAddAdmin] = useState(false);

const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    message: ""
});

const loggedInUser = useSelector(
    (state) => state.auth.user
);

const loggedInRole = loggedInUser?.role;
const loggedInUserId = loggedInUser?.id;
const fetchUsers = async () => {
    try {
        setLoading(true);

        const response = await getAdmins();

        console.log("API Response:", response);
        console.log("Response Data:", response.data);

dispatch(setUsers(response.data));
    } catch (error) {
        console.log("ERROR OBJECT:", error);
        console.log("ERROR RESPONSE:", error.response);

        setSnackbar({
            open: true,
            severity: "error",
            message:
                error.response?.data?.message ||
                "Failed to fetch admins."
        });

    } finally {
        setLoading(false);
    }
};
useEffect(() => {
    fetchUsers();
}, []);
useEffect(() => {

    const keyword = search.toLowerCase();
const filtered = reduxUsers.filter((user) =>
        (user.full_name || "")
            .toLowerCase()
            .includes(keyword) ||
        (user.email || "")
            .toLowerCase()
            .includes(keyword)
    );

    setFilteredUsers(filtered);

}, [search, reduxUsers]);
const canEdit = (user) => {

    if (loggedInRole === "Super Admin") {

        return user.id !== loggedInUserId;

    }

    return user.id === loggedInUserId;

};

const canDelete = (user) => {

    return (
        loggedInRole === "Super Admin" &&
        user.id !== loggedInUserId
    );

};
const handleView = (user) => {

    setSelectedUser(user);

    setOpenView(true);

};
const handleEdit = (user) => {

    if (!canEdit(user)) {

        alert("You cannot edit this account.");

        return;

    }

    setSelectedUser(user);

    setOpenEdit(true);

};
const handleSave = async (formData) => {

    try {

const response = await updateUser(selectedUser.id, formData);

dispatch(updateUserState(response.data.data));

setSnackbar({
    open: true,
    severity: "success",
    message: "Admin updated successfully."
});

setOpenEdit(false);
    } catch (error) {

        setSnackbar({
            open: true,
            severity: "error",
            message:
                error.response?.data?.message ||
                "Unable to update admin."
        });

    }

};
const handleDelete = (user) => {

    if (!canDelete(user)) {

        alert("You cannot delete this account.");

        return;

    }

    setSelectedUser(user);

    setOpenDelete(true);

};
const confirmDelete = async () => {

    try {

await deleteUser(selectedUser.id);

dispatch(deleteUserState(selectedUser.id));

setSnackbar({
    open: true,
    severity: "success",
    message: "Admin deleted successfully."
});

setOpenDelete(false);
    } catch (error) {

        setSnackbar({
            open: true,
            severity: "error",
            message:
                error.response?.data?.message ||
                "Unable to delete admin."
        });

    }

};
// =====================
// DataGrid Columns
// =====================
const handleCreateAdmin = async (formData) => {

    try {

const response = await createAdmin(formData);

dispatch(addUser(response.data.data));

setSnackbar({
    open: true,
    severity: "success",
    message: response.data.message
});

setOpenAddAdmin(false);
    } catch (error) {

        setSnackbar({
            open: true,
            severity: "error",
            message:
                error.response?.data?.message ||
                "Unable to create admin."
        });

    }

};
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
        minWidth: 180,
        renderCell: (params) => params.value || "-"
    },
    {
        field: "role",
        headerName: "Role",
        width: 160,
        renderCell: (params) => (
            <Chip
                label={params.row.role?.role_name || "-"}
                color={
                    params.row.role?.role_name === "Super Admin"
                        ? "error"
                        : "primary"
                }
                size="small"
            />
        )
    },
    {
        field: "status",
        headerName: "Status",
        width: 150,
        renderCell: (params) => {

            let color = "default";

            switch (params.value) {
                case "Active":
                    color = "success";
                    break;

                case "Inactive":
                    color = "warning";
                    break;


                default:
                    color = "default";
            }

            return (
                <Chip
                    label={params.value || "Unknown"}
                    color={color}
                    size="small"
                />
            );
        }
    },
    {
        field: "actions",
        headerName: "Actions",
        width: 190,
        sortable: false,
        renderCell: (params) => (
            <>

                <IconButton
                    color="primary"
                    sx={{
    borderRadius: 2,
}}
                    onClick={() => handleView(params.row)}
                >
                    <VisibilityIcon />
                </IconButton>

                {canEdit(params.row) && (
                    <IconButton
                        color="warning"
                        sx={{
    borderRadius: 2,
}}
                        onClick={() => handleEdit(params.row)}
                    >
                        <EditIcon />
                    </IconButton>
                )}

                {canDelete(params.row) && (
                    <IconButton
                        color="error"
                        sx={{
    borderRadius: 2,
}}
                        onClick={() => handleDelete(params.row)}
                    >
                        <DeleteIcon />
                    </IconButton>
                )}

            </>
        )
    }
];
return (

    <Box p={3}>

<Box
    display="flex"
    justifyContent="space-between"
    alignItems="center"
    flexWrap="wrap"
    gap={2}
    mb={3}
>
<Box>

    <Typography
        variant="h4"
        fontWeight={700}
    >
        Admin Management
    </Typography>

    <Typography
        variant="body2"
        color="text.secondary"
    >
        Manage administrator accounts and permissions.
    </Typography>

</Box>
<Button
    variant="contained"
    color="success"
    sx={{
        borderRadius: 2,
        px: 3,
    }}
                onClick={() => setOpenAddAdmin(true)}
            >
                + Add Admin
            </Button>

        </Box>

        <Box mb={3}>
<TextField
    fullWidth
    sx={{
        "& .MuiOutlinedInput-root": {
            borderRadius: 3,
        },
    }}
                size="small"
                label="Search Admin"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

        </Box>

        {loading ? (

            <Box
                display="flex"
                justifyContent="center"
minHeight="60vh"
alignItems="center"
>
                <CircularProgress />
            </Box>
) : (
    <DataGrid
        rows={filteredUsers}
        columns={columns}
        autoHeight
        disableRowSelectionOnClick
        pageSizeOptions={[5, 10, 20]}
        initialState={{
            pagination: {
                paginationModel: {
                    pageSize: 10,
                },
            },
        }}
        sx={{
            borderRadius: 5,
            border: "1px solid",
            borderColor: "divider",

            "& .MuiDataGrid-columnHeaders": {
                bgcolor: "grey.100",
                fontWeight: 700,
            },

            "& .MuiDataGrid-cell": {
                alignItems: "center",
            },
        }}
    />
)}

{/* View */}
<ViewUserDialog
    open={openView}
    handleClose={() => setOpenView(false)}
    user={selectedUser}
/>
{/* Edit */}

        <EditUserDialog
            open={openEdit}
            handleClose={() => setOpenEdit(false)}
            user={selectedUser}
            handleSave={handleSave}
        />

        {/* Delete */}

<Dialog
    open={openDelete}
    onClose={() => setOpenDelete(false)}
    PaperProps={{
        sx: {
            borderRadius: 4,
        },
    }}
>
            <DialogTitle>

                Delete Admin

            </DialogTitle>

            <DialogContent>

                <DialogContentText>

                    Are you sure you want to delete

                    <strong>
                        {" "}
                        {selectedUser?.full_name}
                    </strong>

                    ?

                </DialogContentText>

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={() => setOpenDelete(false)}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    color="error"
                    onClick={confirmDelete}
                >
                    Delete
                </Button>

            </DialogActions>

        </Dialog>

        {/* Add Admin */}
<AddAdminDialog
    open={openAddAdmin}
    handleClose={() => setOpenAddAdmin(false)}
    handleCreate={handleCreateAdmin}
/>
        {/* Snackbar */}

        <Snackbar
            open={snackbar.open}
            autoHideDuration={3000}
            anchorOrigin={{
                vertical: "top",
                horizontal: "right"
            }}
            onClose={() =>
                setSnackbar({
                    ...snackbar,
                    open: false
                })
            }
        >

            <Alert
                severity={snackbar.severity}
                variant="filled"
                onClose={() =>
                    setSnackbar({
                        ...snackbar,
                        open: false
                    })
                }
            >

                {snackbar.message}

            </Alert>

        </Snackbar>

    </Box>

);
}
export default AdminManagement;