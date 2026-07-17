import { useEffect, useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Box,
} from "@mui/material";

import { getAlbums } from "../../services/albumService";
import { uploadSong } from "../../services/songService";

function UploadSongDialog({ open, onClose, onSuccess }) {
  const [albums, setAlbums] = useState([]);

  const [formData, setFormData] = useState({
    album_id: "",
    title: "",
    description: "",
    release_date: "",
  });

  const [audioFile, setAudioFile] = useState(null);
  const [coverImage, setCoverImage] = useState(null);
  const [coverPreview, setCoverPreview] = useState("");
  useEffect(() => {
    if (open) {
      fetchAlbums();
    }
  }, [open]);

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

      if (coverImage) {
        data.append("cover_image", coverImage);
      }
      const response = await uploadSong(data);

      alert(response.message);

      setFormData({
        album_id: "",
        title: "",
        description: "",
        release_date: "",
      });

      setAudioFile(null);
      setCoverImage(null);
      setCoverPreview("");
      onClose();

      onSuccess();
    } catch (error) {
      alert(error.response?.data?.message || "Upload failed.");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Upload Song</DialogTitle>

      <Box component="form" onSubmit={handleSubmit}>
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
              <MenuItem key={album.id} value={album.id}>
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
          <Box mt={3}>
            <Button
              component="label"
              variant="outlined"
              fullWidth
              sx={{
                py: 2,
                borderStyle: "dashed",
                borderRadius: 3,
              }}
            >
              {coverImage ? "Change Cover Image" : "Upload Cover Image"}

              <input
                hidden
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];

                  if (!file) return;

                  setCoverImage(file);
                  setCoverPreview(URL.createObjectURL(file));
                }}
              />
            </Button>

            {coverPreview && (
              <Box
                component="img"
                src={coverPreview}
                sx={{
                  mt: 2,
                  width: "100%",
                  height: 220,
                  objectFit: "cover",
                  borderRadius: 3,
                }}
              />
            )}
          </Box>

          <Box mt={3}>
            <Button component="label" variant="outlined" fullWidth>
              {audioFile ? audioFile.name : "Upload Audio File"}

              <input
                hidden
                type="file"
                accept="audio/*"
                onChange={(e) => setAudioFile(e.target.files[0])}
              />
            </Button>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>

          <Button type="submit" variant="contained">
            Upload Song
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

export default UploadSongDialog;
