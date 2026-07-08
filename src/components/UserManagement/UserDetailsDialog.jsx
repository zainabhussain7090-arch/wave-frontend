import {
    Dialog,
    DialogTitle,
    DialogContent,
    Typography,
    Avatar,
    Box,
    Grid,
    Chip,
    Button
} from "@mui/material";

function UserDetailsDialog({

    open,

    handleClose,

    user

}) {

    if (!user) return null;

    return (

        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="sm"
        >

            <DialogTitle>

                User Details

            </DialogTitle>

            <DialogContent>

                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        mb: 3
                    }}
                >

                    <Avatar
                        src={user.profile_picture}
                        sx={{
                            width: 90,
                            height: 90
                        }}
                    >
                        {user.full_name?.charAt(0)}
                    </Avatar>

                </Box>

                <Grid container spacing={2}>

                    <Grid item xs={6}>
                        <Typography fontWeight="bold">
                            Name
                        </Typography>

                        <Typography>
                            {user.full_name}
                        </Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography fontWeight="bold">
                            Email
                        </Typography>

                        <Typography>
                            {user.email}
                        </Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography fontWeight="bold">
                            Role
                        </Typography>

                        <Typography>
                            {user.role?.role_name}
                        </Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography fontWeight="bold">
                            Status
                        </Typography>

                        <Chip
                            label={user.status}
                            color={
                                user.status === "Active"
                                    ? "success"
                                    : user.status === "Inactive"
                                    ? "warning"
                                    : "error"
                            }
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <Typography fontWeight="bold">
                            Address
                        </Typography>

                        <Typography>
                            {user.address || "-"}
                        </Typography>
                    </Grid>

                </Grid>

                <Box
                    sx={{
                        mt: 4,
                        textAlign: "right"
                    }}
                >

                    <Button
                        variant="contained"
                        onClick={handleClose}
                    >
                        Close
                    </Button>

                </Box>

            </DialogContent>

        </Dialog>

    );

}

export default UserDetailsDialog;