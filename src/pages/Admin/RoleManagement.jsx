import {
    Box,
    Typography,
    Paper,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    IconButton
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useSelector } from "react-redux";
function RoleManagement() {
const loggedInUser = useSelector(
    (state) => state.auth.user
);
const roles = [

    {
        id: 1,
        role_name: "Super Admin",
        users: 1
    },

    {
        id: 2,
        role_name: "Admin",
        users: 2
    },

    {
        id: 3,
        role_name: "Moderator",
        users: 5
    },

    {
        id: 4,
        role_name: "Artist",
        users: 18
    },

    {
        id: 5,
        role_name: "Listener",
        users: 124
    }

];
const [selectedRole, setSelectedRole] = useState(null);
const [open, setOpen] = useState(false);
const handleEdit = (role) => {

const currentRole = useSelector(
    (state) => state.auth.user?.role
);
    if (
        currentRole === "Admin" &&
        (
            role.role_name === "Super Admin" ||
            role.role_name === "Admin"
        )
    ) {

        alert("Access Denied.");

        return;

    }

    alert(`Edit ${role.role_name}`);

};
const handleView = (role) => {

    setSelectedRole(role);

    setOpen(true);

};
const handleDelete = (role) => {

    if (
        role.role_name === "Super Admin" ||
        role.role_name === "Admin"
    ) {

        alert("This role cannot be deleted.");

        return;

    }

    alert(`Delete ${role.role_name}`);

};
    return (

        <Box sx={{ p: 3 }}>

            <Typography
                variant="h4"
                fontWeight="bold"
                mb={3}
            >
                Role Management
            </Typography>

            <Paper sx={{ p: 2 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Role Name</TableCell>
                            <TableCell>Users</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {roles.map((role) => (
                            <TableRow key={role.id}>
                                <TableCell>{role.role_name}</TableCell>
                                <TableCell>{role.users}</TableCell>
                                <TableCell>
                                    <IconButton
    color="warning"
    disabled={
loggedInUser?.role === "Admin" &&
(
    role.role_name === "Super Admin" ||
    role.role_name === "Admin"
)
    }
    onClick={() => handleEdit(role)}
>
    <EditIcon />
</IconButton>
                                    <IconButton
    color="error"
    disabled={
        role.role_name === "Super Admin" ||
        role.role_name === "Admin"
    }
    onClick={() => handleDelete(role)}
>
    <DeleteIcon />
</IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>

        </Box>

    );

}

export default RoleManagement;