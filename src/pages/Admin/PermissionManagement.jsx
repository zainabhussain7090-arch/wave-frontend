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

            <Typography
                variant="h4"
                fontWeight="bold"
                mb={3}
            >
                Permission Management
            </Typography>

            <Paper sx={{ p: 3 }}>

                <Grid container spacing={3}>

                    <Grid item xs={12}>

                        <FormControl fullWidth>

                            <InputLabel>
                                Role
                            </InputLabel>

                            <Select
                                value={role}
                                label="Role"
                                onChange={(e) =>
                                    setRole(e.target.value)
                                }
                            >

                                <MenuItem value="Super Admin">
                                    Super Admin
                                </MenuItem>

                                <MenuItem value="Admin">
                                    Admin
                                </MenuItem>

                                <MenuItem value="Moderator">
                                    Moderator
                                </MenuItem>

                                <MenuItem value="Artist">
                                    Artist
                                </MenuItem>

                                <MenuItem value="Listener">
                                    Listener
                                </MenuItem>

                            </Select>

                        </FormControl>

                    </Grid>

                    <Grid item xs={12}>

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

                    </Grid>

                    <Grid item xs={12}>

                        <Button
                            variant="contained"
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