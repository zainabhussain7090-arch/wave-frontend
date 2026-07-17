import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import MusicCard from "../../components/MusicCard";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { recordPlay } from "../../services/playService";
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  TextField,
  Grid,
  Box,
  Divider,
  Chip,
  Button,
  Stack,
  InputAdornment,
  CircularProgress,
  IconButton,
  Tooltip,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItemButton,
  ListItemText,
  Snackbar,
  Alert,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import PlaylistAddRoundedIcon from "@mui/icons-material/PlaylistAddRounded";
import FlagRoundedIcon from "@mui/icons-material/FlagRounded";
import PlayCircleFilledRoundedIcon from "@mui/icons-material/PlayCircleFilledRounded";
import HeadphonesRoundedIcon from "@mui/icons-material/HeadphonesRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";

import { getPublishedSongs } from "../../services/songService";
import { useRef } from "react";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import Slider from "@mui/material/Slider";
import {
  getFavorites,
  addFavorite,
  removeFavorite,
} from "../../services/favoriteService";

import {
  getPlaylists,
  addSongToPlaylist,
  createPlaylist,
} from "../../services/playlistService";
function DiscoverMusic() {
  const navigate = useNavigate();
  const [songs, setSongs] = useState([]);
  const audioRef = useRef(null);

  const [playingSong, setPlayingSong] = useState(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(100);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [favorites, setFavorites] = useState([]);

  const [playlistSongs, setPlaylistSongs] = useState([]);
  const [playlistDialogOpen, setPlaylistDialogOpen] = useState(false);

  const [selectedSong, setSelectedSong] = useState(null);

  const [playlists, setPlaylists] = useState([]);

  const [newPlaylistName, setNewPlaylistName] = useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  useEffect(() => {
    loadData();
  }, []);
  const loadData = async () => {
    setLoading(true);

    try {
      await Promise.all([fetchSongs(), fetchFavoriteSongs()]);
    } finally {
      setLoading(false);
    }
  };
  const loadPlaylists = async () => {
    try {
      const response = await getPlaylists();
      setPlaylists(response.data);
    } catch (error) {
      console.error(error);
    }
  };
  const handleAddSongToPlaylist = async (playlistId) => {
    try {
      await addSongToPlaylist(playlistId, selectedSong.id);

      setSnackbar({
        open: true,
        severity: "success",
        message: `"${selectedSong.title}" added to playlist.`,
      });

      setPlaylistDialogOpen(false);
    } catch (error) {
      setSnackbar({
        open: true,
        severity: "error",
        message: error.response?.data?.message || error.message,
      });
    }
  };
  const handlePlay = async (songId) => {
    try {
      await recordPlay(songId);

      setSongs((previousSongs) =>
        previousSongs.map((song) =>
          song.id === songId
            ? {
                ...song,
                playCount: (song.playCount || 0) + 1,
              }
            : song,
        ),
      );
    } catch (error) {
      console.error(error);
    }
  };
  const handleCreatePlaylist = async () => {
    if (!newPlaylistName.trim()) return;

    try {
      const response = await createPlaylist(newPlaylistName);

      setPlaylists((prev) => [response.data, ...prev]);

      setNewPlaylistName("");

      setSnackbar({
        open: true,
        severity: "success",
        message: "Playlist created successfully.",
      });
    } catch (error) {
      setSnackbar({
        open: true,
        severity: "error",
        message: error.response?.data?.message || error.message,
      });
    }
  };
  const fetchSongs = async () => {
    try {
      const response = await getPublishedSongs();
      setSongs(response.data);
    } catch (error) {
      console.error("Error fetching songs:", error);
    } finally {
      setLoading(false);
    }
  };
  const fetchFavoriteSongs = async () => {
    try {
      const response = await getFavorites();

      const ids = response.data.map((favorite) => favorite.song_id);

      setFavorites(ids);
    } catch (error) {
      console.error("Error loading favorites:", error);
    }
  };
  const formatDuration = (seconds) => {
    if (!seconds) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const toggleFavorite = async (songId) => {
    try {
      if (favorites.includes(songId)) {
        await removeFavorite(songId);

        setFavorites((previous) => previous.filter((id) => id !== songId));

        setSongs((previousSongs) =>
          previousSongs.map((song) =>
            song.id === songId
              ? {
                  ...song,
                  likeCount: Math.max(0, (song.likeCount || 1) - 1),
                }
              : song,
          ),
        );
      } else {
        await addFavorite(songId);

        setFavorites((previous) => [...previous, songId]);

        setSongs((previousSongs) =>
          previousSongs.map((song) =>
            song.id === songId
              ? {
                  ...song,
                  likeCount: (song.likeCount || 0) + 1,
                }
              : song,
          ),
        );
      }
    } catch (error) {
      console.error(error);
    }
  };
  const addToPlaylist = async (song) => {
    setSelectedSong(song);

    await loadPlaylists();

    setPlaylistDialogOpen(true);
  };
  const reportSong = (song) => {
    alert(`Report submitted for "${song.title}"`);
  };
  const filteredSongs = useMemo(() => {
    return songs.filter((song) => {
      const keyword = search.toLowerCase();

      return (
        song.title.toLowerCase().includes(keyword) ||
        song.album?.title?.toLowerCase().includes(keyword) ||
        song.artist?.stage_name?.toLowerCase().includes(keyword)
      );
    });
  }, [songs, search]);
  if (loading) {
    return (
      <Container
        maxWidth={false}
        sx={{
          py: 5,
          px: { xs: 2, md: 5, lg: 6 },
          maxWidth: "1400px",
          mx: "auto",
        }}
      >
        <Typography variant="h5">Loading songs...</Typography>
      </Container>
    );
  }

  return (
    <Container
      maxWidth={false}
      sx={{
        py: 5,
        px: { xs: 2, md: 5, lg: 6 },
        maxWidth: "1400px",
        mx: "auto",
      }}
    >
      <Box
        sx={{
          mb: 5,
          py: 5,
          px: 4,
          width: "100%",
          maxWidth: "100%",
          borderRadius: 3,
          background:
            "linear-gradient(135deg,#4f46e5 0%, #7c3aed 55%, #111827 100%)",
          color: "#fff",
        }}
      >
        <Typography variant="h3" fontWeight={800}>
          Discover Music
        </Typography>

        <Typography mt={1} sx={{ opacity: 0.9 }}>
          Explore the latest tracks, discover artists, and enjoy music on Wave.
        </Typography>
      </Box>
      <TextField
        fullWidth
        placeholder="Search songs, albums or artists..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{
          mb: 5,
          "& .MuiOutlinedInput-root": {
            borderRadius: 3,
            bgcolor: "#161b22",
            height: 58,
          },
          "& input": {
            fontSize: 16,
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />
      {filteredSongs.length === 0 ? (
        <Typography>No songs found.</Typography>
      ) : (
        <Grid container spacing={4}>
          {filteredSongs.map((song) => (
            <Grid item xs={12} sm={6} lg={4} key={song.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: 0,
                  border: "1px solid",
                  borderColor: "divider",
                  transition: ".25s",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",

                  "&:hover img": {
                    transform: "scale(1.05)",
                  },

                  "&:hover": {
                    transform: "translateY(-4px) scale(1.01)",
                    borderColor: "primary.main",
                    boxShadow: "0 16px 32px rgba(0,0,0,.35)",
                  },
                }}
              >
                <CardContent
                  sx={{
                    p: 0,
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,

                    "&:last-child": {
                      pb: 0,
                    },
                  }}
                >
                  {/* Cover */}
                  {song.cover_image || song.album?.cover_image ? (
                    <CardMedia
                      component="img"
                      image={
                        song.cover_image
                          ? `http://localhost:5000/${song.cover_image}`
                          : `http://localhost:5000/${song.album.cover_image}`
                      }
                      alt={song.title}
                      sx={{
                        height: 220,
                        objectFit: "cover",
                        transition: "transform .35s",
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        height: 220,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "#1f2937",
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 90,
                          height: 90,
                          bgcolor: "primary.main",
                        }}
                      >
                        <MusicNoteRoundedIcon sx={{ fontSize: 50 }} />
                      </Avatar>
                    </Box>
                  )}
                  <Box
                    sx={{
                      p: 2.5,
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                    }}
                  >
                    <Typography
                      variant="h6"
                      fontWeight={700}
                      noWrap
                      sx={{
                        mb: 0.5,
                      }}
                    >
                      {song.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="primary"
                      fontWeight={600}
                      sx={{
                        cursor: "pointer",
                        "&:hover": {
                          textDecoration: "underline",
                        },
                      }}
                    >
                      {song.artist?.stage_name}
                    </Typography>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{
                        height: 28,
                        mb: 2,
                      }}
                    >
                      <Chip
                        icon={<AlbumRoundedIcon />}
                        label={song.album?.title || "Single"}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          borderRadius: 2,
                        }}
                      />

                      <Chip
                        color="success"
                        label={song.status}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          borderRadius: 2,
                        }}
                      />
                    </Stack>

                    <Typography
                      color="text.secondary"
                      sx={{
                        height: 42,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        mb: 2,
                      }}
                    >
                      {song.description || "No description available."}
                    </Typography>

                    {/* Spotify Stats */}
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{
                        height: 28,
                        mb: 2,
                      }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <HeadphonesRoundedIcon
                          color="primary"
                          fontSize="small"
                        />

                        <Typography variant="body2">
                          {song.playCount}
                        </Typography>
                      </Stack>

                      <Stack direction="row" spacing={1} alignItems="center">
                        <FavoriteRoundedIcon
                          sx={{
                            color: "#ef4444",
                            fontSize: 18,
                          }}
                        />

                        <Typography variant="body2">
                          {song.likeCount}
                        </Typography>
                      </Stack>

                      <Typography variant="body2" color="text.secondary">
                        {formatDuration(song.duration)}
                      </Typography>
                    </Stack>

                    <Divider sx={{ my: 2 }} />
                    <Box
                      sx={{
                        bgcolor: "#111827",
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: "#374151",
                        px: 1.5,
                        py: 1,
                        minHeight: 62,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <audio
                        ref={audioRef}
                        src={`http://localhost:5000/${song.audio_path}`}
                        preload="metadata"
                        onLoadedMetadata={() => {
                          if (audioRef.current) {
                            setDuration(audioRef.current.duration);
                          }
                        }}
                        onTimeUpdate={() => {
                          if (audioRef.current) {
                            setProgress(audioRef.current.currentTime);
                          }
                        }}
                        onPlay={() => {
                          setPlayingSong(song.id);
                          handlePlay(song.id);
                        }}
                        onEnded={() => {
                          setPlayingSong(null);
                          setProgress(0);
                        }}
                      />

                      <Stack direction="row" spacing={2} alignItems="center">
                        <IconButton
                          onClick={() => {
                            if (!audioRef.current) return;

                            if (playingSong === song.id) {
                              audioRef.current.pause();
                              setPlayingSong(null);
                            } else {
                              audioRef.current.play();
                            }
                          }}
                          sx={{
                            bgcolor:
                              playingSong === song.id ? "#22c55e" : "#6366f1",
                            color: "#fff",

                            "&:hover": {
                              bgcolor:
                                playingSong === song.id ? "#16a34a" : "#4f46e5",
                            },
                          }}
                        >
                          {playingSong === song.id ? (
                            <PauseRoundedIcon />
                          ) : (
                            <PlayArrowRoundedIcon />
                          )}
                        </IconButton>

                        <Box flex={1}>
                          <Slider
                            value={progress}
                            max={duration || 1}
                            onChange={(_, value) => {
                              if (audioRef.current) {
                                audioRef.current.currentTime = value;
                                setProgress(value);
                              }
                            }}
                            sx={{
                              color: "#6366f1",
                            }}
                          />
                        </Box>

                        <Box
                          sx={{
                            width: 90,
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          <VolumeUpRoundedIcon sx={{ fontSize: 20 }} />

                          <Slider
                            size="small"
                            value={volume}
                            onChange={(_, value) => {
                              setVolume(value);

                              if (audioRef.current) {
                                audioRef.current.volume = value / 100;
                              }
                            }}
                          />
                        </Box>
                      </Stack>
                    </Box>
                    <Box
                      sx={{
                        mt: "auto",
                        pt: 2,
                        borderTop: "1px solid rgba(255,255,255,.08)",
                      }}
                    >
                      <Stack
                        direction="row"
                        justifyContent="space-evenly"
                        alignItems="center"
                      >
                        <IconButton
                          color={
                            favorites.includes(song.id) ? "error" : "default"
                          }
                          onClick={() => toggleFavorite(song.id)}
                          sx={{
                            bgcolor: "background.default",
                            "&:hover": {
                              bgcolor: "action.hover",
                            },
                          }}
                        >
                          {favorites.includes(song.id) ? (
                            <FavoriteRoundedIcon />
                          ) : (
                            <FavoriteBorderRoundedIcon />
                          )}
                        </IconButton>

                        <Tooltip title="Add to Playlist">
                          <IconButton
                            color="primary"
                            onClick={() => addToPlaylist(song)}
                            sx={{
                              bgcolor: "background.default",
                              "&:hover": {
                                bgcolor: "action.hover",
                              },
                            }}
                          >
                            <PlaylistAddRoundedIcon />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Report Song">
                          <IconButton
                            color="warning"
                            onClick={() => reportSong(song)}
                            sx={{
                              bgcolor: "background.default",
                              "&:hover": {
                                bgcolor: "action.hover",
                              },
                            }}
                          >
                            <FlagRoundedIcon />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
      <Dialog
        open={playlistDialogOpen}
        onClose={() => setPlaylistDialogOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Add to Playlist</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            label="New Playlist"
            value={newPlaylistName}
            onChange={(e) => setNewPlaylistName(e.target.value)}
            sx={{
              mt: 1,
              mb: 2,
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
              },
            }}
          />
          <Button
            fullWidth
            variant="contained"
            onClick={handleCreatePlaylist}
            disabled={!newPlaylistName.trim()}
            sx={{ mb: 3 }}
          >
            Create Playlist
          </Button>

          <List>
            {playlists.map((playlist) => (
              <ListItemButton
                key={playlist.id}
                onClick={() => handleAddSongToPlaylist(playlist.id)}
              >
                <ListItemText primary={playlist.name} />
              </ListItemButton>
            ))}
          </List>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setPlaylistDialogOpen(false)}>Cancel</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() =>
          setSnackbar((prev) => ({
            ...prev,
            open: false,
          }))
        }
      >
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default DiscoverMusic;
