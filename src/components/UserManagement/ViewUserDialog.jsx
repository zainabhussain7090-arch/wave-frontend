import {
    Dialog,
    DialogTitle,
    DialogContent,
    Typography,
    Avatar,
    Stack
} from "@mui/material";

export default function ViewUserDialog({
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

                <Stack
                    spacing={2}
                    alignItems="center"
                >

                    <Avatar
                        src={user.profile_picture}
                        sx={{
                            width: 100,
                            height: 100
                        }}
                    >
                        {user.full_name?.charAt(0)}
                    </Avatar>

                    <Typography>
                        <b>Name:</b> {user.full_name}
                    </Typography>

                    <Typography>
                        <b>Email:</b> {user.email}
                    </Typography>

                    <Typography>
                        <b>Role:</b> {user.role?.role_name}
                    </Typography>

                    <Typography>
                        <b>Status:</b> {user.status}
                    </Typography>

                    <Typography>
                        <b>Phone:</b> {user.phone}
                    </Typography>

                </Stack>

            </DialogContent>

        </Dialog>

    );

}