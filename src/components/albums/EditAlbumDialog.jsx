
import { useState, useEffect } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack,
    Typography,
    Box,
    Avatar,
    IconButton,
    CircularProgress,
    Divider,
} from "@mui/material";

import PhotoCamera from "@mui/icons-material/PhotoCamera";
import CloseIcon from "@mui/icons-material/Close";

import toast from "react-hot-toast";
import {
    updateAlbum,
} from "../../services/albumService";
function EditAlbumDialog({
    open,
    onClose,
    onSuccess,
    album,
}) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [releaseDate, setReleaseDate] = useState("");
    const [coverImage, setCoverImage] = useState("");
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (album) {
            setTitle(album.title || "");
            setDescription(album.description || "");
            setReleaseDate(album.release_date || "");
            setCoverImage("");

            setPreview(
                album.cover_image
                    ? `http://localhost:5000/${album.cover_image}`
                    : ""
            );
        }
    }, [album]);

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setReleaseDate("");
        setCoverImage("");
        setPreview("");
    };
const handleClose = () => {

        if (loading) return;

        resetForm();
        onClose();

    };

    const handleImage = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setCoverImage(file);

        setPreview(URL.createObjectURL(file));

    };

    const validate = () => {

        if (!title.trim()) {

            toast.error("Album title is required");

            return false;
        }

        return true;

    };
        const handleUpdate= async () => {

        if (!validate()) return;

        try {

            setLoading(true);

await updateAlbum(album.id, {
    title,
    description,
    release_date: releaseDate,
    cover_image: coverImage,
});
            toast.success("Album updated successfully");

            resetForm();

            onSuccess();

            onClose();

        } catch (error) {

            console.error(error);

            toast.error(
                error?.response?.data?.message ||
                "Failed to edit album"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="sm"
        >

            <DialogTitle>

                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                >

                    <Typography
                        variant="h5"
                        fontWeight={700}
                    >
                        Edit Album
                    </Typography>

                    <IconButton
                        onClick={handleClose}
                    >
                        <CloseIcon />
                    </IconButton>

                </Box>

            </DialogTitle>

            <Divider />

            <DialogContent>

                <Stack spacing={3} mt={1}>

                    <TextField
                        label="Album Title"
                        fullWidth
                        value={title}
                        onChange={(e) =>
                            setTitle(e.target.value)
                        }
                    />

                    <TextField
                        label="Description"
                        multiline
                        rows={4}
                        fullWidth
                        value={description}
                        onChange={(e) =>
                            setDescription(e.target.value)
                        }
                    />

                    <TextField
                        type="date"
                        fullWidth
                        value={releaseDate}
                        onChange={(e) =>
                            setReleaseDate(e.target.value)
                        }
                        InputLabelProps={{
                            shrink: true,
                        }}
                        label="Release Date"
                    />

                    <Box>

                        <Typography
                            fontWeight={600}
                            mb={1}
                        >
                            Album Cover
                        </Typography>

                        <Stack
                            direction="row"
                            spacing={3}
                            alignItems="center"
                        >

                            <Avatar
                                src={preview}
                                variant="rounded"
                                sx={{
                                    width: 120,
                                    height: 120,
                                }}
                            />

                            <Button
                                component="label"
                                variant="outlined"
                                startIcon={<PhotoCamera />}
                            >

                                Choose Image

                                <input
                                    hidden
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImage}
                                />

                            </Button>

                        </Stack>

                    </Box>

                </Stack>

            </DialogContent>

            <DialogActions sx={{ p: 3 }}>

                <Button
                    onClick={handleClose}
                    disabled={loading}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={handleUpdate}
                    disabled={loading}
                >

                    {loading ? (
                        <CircularProgress
                            size={22}
                            color="inherit"
                        />
                    ) : (
                        "Edit Album"
                    )}

                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default EditAlbumDialog;