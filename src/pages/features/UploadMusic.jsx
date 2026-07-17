import { useEffect, useState } from "react";

import {
    Box,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    MenuItem,
    TextField,
    Typography,
} from "@mui/material";

import { getAlbums } from "../../services/albumService";
import { uploadSong } from "../../services/songService";

function UploadMusic() {

    const [albums, setAlbums] = useState([]);

    const [open, setOpen] = useState(false);

    const [formData, setFormData] = useState({
        album_id: "",
        title: "",
        description: "",
        release_date: "",
    });

    const [audioFile, setAudioFile] = useState(null);

    useEffect(() => {

        fetchAlbums();

    }, []);

    const fetchAlbums = async () => {

        try {

            const response = await getAlbums();

            setAlbums(response.data || []);

        } catch (error) {

            console.error(error);

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value,

        });

    };

    const handleFileChange = (e) => {

        setAudioFile(e.target.files[0]);

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const data = new FormData();

            data.append("album_id", formData.album_id);
            data.append("title", formData.title);
            data.append("description", formData.description);
            data.append("release_date", formData.release_date);

            if (audioFile) {

                data.append("audio_file", audioFile);

            }

            const response = await uploadSong(data);

            alert(response.message);

            setOpen(false);

            setFormData({
                album_id: "",
                title: "",
                description: "",
                release_date: "",
            });

            setAudioFile(null);

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Upload failed."
            );

        }

    };

    return (

        <>

            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
            >

                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Upload Music
                </Typography>

                <Button
                    variant="contained"
                    onClick={() => setOpen(true)}
                >
                    Upload Song
                </Button>

            </Box>

            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                fullWidth
                maxWidth="md"
            >

                <DialogTitle>

                    Upload New Song

                </DialogTitle>

                <Box
                    component="form"
                    onSubmit={handleSubmit}
                >

                    <DialogContent>

                        <TextField
                            fullWidth
                            select
                            label="Album"
                            name="album_id"
                            value={formData.album_id}
                            onChange={handleChange}
                            margin="normal"
                            required
                        >

                            {albums.map((album) => (

                                <MenuItem
                                    key={album.id}
                                    value={album.id}
                                >
                                    {album.title}
                                </MenuItem>

                            ))}

                        </TextField>

                        <TextField
                            fullWidth
                            label="Song Title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            margin="normal"
                            required
                        />

                        <TextField
                            fullWidth
                            multiline
                            rows={4}
                            label="Description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            margin="normal"
                        />

                        <TextField
                            fullWidth
                            type="date"
                            label="Release Date"
                            name="release_date"
                            value={formData.release_date}
                            onChange={handleChange}
                            margin="normal"
                            InputLabelProps={{
                                shrink: true,
                            }}
                        />

                        <Box mt={2}>

                            <input
                                type="file"
                                accept="audio/*"
                                onChange={handleFileChange}
                            />

                        </Box>

                    </DialogContent>

                    <DialogActions>

                        <Button
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            variant="contained"
                        >
                            Upload Song
                        </Button>

                    </DialogActions>

                </Box>

            </Dialog>

        </>

    );

}

export default UploadMusic;