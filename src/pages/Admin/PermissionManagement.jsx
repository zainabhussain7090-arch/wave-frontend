import {
    Box,
    Typography,
    Paper,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Checkbox,
    FormControlLabel,
    Button
} from "@mui/material";

import { useState } from "react";

function PermissionManagement() {

    const [role, setRole] = useState("Admin");

    const [permissions, setPermissions] = useState({

        dashboard: true,
        users: true,
        roles: false,
        permissions: false,
        music: true,
        reports: true

    });

    const handleChange = (e) => {

        setPermissions({

            ...permissions,

            [e.target.name]: e.target.checked

        });

    };

    const handleSave = () => {

        alert(`Permissions updated for ${role}`);

    };

    return (

        <Box sx={{ p: 3 }}>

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
            Permission Management
        </Typography>

        <Typography
            variant="body2"
            color="text.secondary"
        >
            Manage role-based permissions across the platform.
        </Typography>

    </Box>

</Box>
<Paper
    sx={{
        p: 4,
        borderRadius: 5,
        border: "1px solid",
        borderColor: "divider",
    }}
>
    <Grid container spacing={3}>

        <Grid item xs={12}>

            <FormControl fullWidth>

                <InputLabel>Role</InputLabel>

                <Select
                    value={role}
                    label="Role"
                    sx={{
                        borderRadius: 3,
                    }}
                    onChange={(e) => setRole(e.target.value)}
                >
                    <MenuItem value="Super Admin">Super Admin</MenuItem>
                    <MenuItem value="Admin">Admin</MenuItem>
                    <MenuItem value="Moderator">Moderator</MenuItem>
                    <MenuItem value="Artist">Artist</MenuItem>
                    <MenuItem value="Listener">Listener</MenuItem>
                </Select>

            </FormControl>

        </Grid>

        <Grid item xs={12}>

            <Box
                display="flex"
                flexDirection="column"
                gap={1}
            >

                <FormControlLabel
                    control={
                        <Checkbox
                            checked={permissions.dashboard}
                            name="dashboard"
                            onChange={handleChange}
                        />
                    }
                    label="Dashboard"
                />

                <FormControlLabel
                    control={
                        <Checkbox
                            checked={permissions.users}
                            name="users"
                            onChange={handleChange}
                        />
                    }
                    label="Users"
                />

                <FormControlLabel
                    control={
                        <Checkbox
                            checked={permissions.roles}
                            name="roles"
                            onChange={handleChange}
                        />
                    }
                    label="Roles"
                />

                <FormControlLabel
                    control={
                        <Checkbox
                            checked={permissions.permissions}
                            name="permissions"
                            onChange={handleChange}
                        />
                    }
                    label="Permissions"
                />

                <FormControlLabel
                    control={
                        <Checkbox
                            checked={permissions.music}
                            name="music"
                            onChange={handleChange}
                        />
                    }
                    label="Music"
                />

                <FormControlLabel
                    control={
                        <Checkbox
                            checked={permissions.reports}
                            name="reports"
                            onChange={handleChange}
                        />
                    }
                    label="Reports"
                />

            </Box>

        </Grid>

        <Grid item xs={12}>

            <Button
                variant="contained"
                color="success"
                sx={{
                    borderRadius: 2,
                    px: 4,
                }}
                onClick={handleSave}
            >
                Save Permissions
            </Button>

        </Grid>

    </Grid>

</Paper>
</Box>

);

}

export default PermissionManagement;