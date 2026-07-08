import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Grid,
    MenuItem
} from "@mui/material";

import { useEffect, useState } from "react";

function EditUserDialog({

    open,
    handleClose,
    user,
    handleSave

}) {

    const [formData, setFormData] = useState({

        full_name: "",
        email: "",
        address: "",
        role_id: "",
        status: "Active"

    });

    useEffect(() => {

        if (user) {

            setFormData({

                full_name: user.full_name || "",
                email: user.email || "",
                address: user.address || "",
                role_id: user.role_id || "",
                status: user.status || "Active"

            });

        }

    }, [user]);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    return (

        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="sm"
        >

            <DialogTitle>

                Edit User

            </DialogTitle>

            <DialogContent>

                <Grid container spacing={2} sx={{ mt: 1 }}>

                    <Grid item xs={12}>

                        <TextField
                            fullWidth
                            label="Full Name"
                            name="full_name"
                            value={formData.full_name}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12}>

                        <TextField
                            fullWidth
                            label="Email"
                            name="email"
                            value={formData.email}
                            InputProps={{
                                readOnly: true
                            }}
                        />

                    </Grid>

                    <Grid item xs={12}>

                        <TextField
                            fullWidth
                            label="Address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={6}>

                        <TextField
                            select
                            fullWidth
                            label="Role"
                            name="role_id"
                            value={formData.role_id}
                            onChange={handleChange}
                        >

                            {localStorage.getItem("role") === "Super Admin" && (
                                <MenuItem value={1}>
                                    Super Admin
                                </MenuItem>
                            )}

                            {localStorage.getItem("role") === "Super Admin" && (
                                <MenuItem value={2}>
                                    Admin
                                </MenuItem>
                            )}

                            <MenuItem value={3}>
                                Moderator
                            </MenuItem>

                            <MenuItem value={4}>
                                Artist
                            </MenuItem>

                            <MenuItem value={5}>
                                Listener
                            </MenuItem>

                        </TextField>

                    </Grid>

                    <Grid item xs={6}>

                        <TextField
                            select
                            fullWidth
                            label="Status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >

                            <MenuItem value="Active">
                                Active
                            </MenuItem>

                            <MenuItem value="Inactive">
                                Inactive
                            </MenuItem>

                        </TextField>

                    </Grid>

                </Grid>

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={handleClose}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={() => handleSave(formData)}
                >
                    Save
                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default EditUserDialog;