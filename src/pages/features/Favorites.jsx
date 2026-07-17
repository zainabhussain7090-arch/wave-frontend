import { useEffect, useMemo, useState, useRef } from "react";
import toast from "react-hot-toast";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  TextField,
  InputAdornment,
  Stack,
  Chip,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
} from "@mui/material";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import SearchIcon from "@mui/icons-material/Search";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Slider from "@mui/material/Slider";

import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FlagRoundedIcon from "@mui/icons-material/FlagRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import HeadphonesRoundedIcon from "@mui/icons-material/HeadphonesRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import { getFavorites, removeFavorite } from "../../services/favoriteService";

import { reportSong } from "../../services/reportService";
function Favorites() {
  const audioRef = useRef(null);

  const [playingSong, setPlayingSong] = useState(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(100);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportOpen, setReportOpen] = useState(false);

  const [selectedSong, setSelectedSong] = useState(null);

  const [reason, setReason] = useState("Spam");

  const [description, setDescription] = useState("");
  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const response = await getFavorites();
      setFavorites(response.data);
    } catch (error) {
      console.error("Error fetching favorites:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (seconds) => {
    if (!seconds) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const handleRemoveFavorite = async (songId) => {
    try {
      await removeFavorite(songId);

      setFavorites((prev) =>
        prev.filter((favorite) => favorite.song_id !== songId),
      );

      toast.success("Removed from favorites.");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to remove favorite.",
      );
    }
  };
  const openReportDialog = (song) => {
    setSelectedSong(song);

    setReason("Spam");

    setDescription("");

    setReportOpen(true);
  };
  const submitReport = async () => {
    try {
      await reportSong({
        song_id: selectedSong.id,

        reason,

        description,
      });

      toast.success("Song reported successfully.");

      setReportOpen(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to report song.");
    }
  };
  const filteredSongs = useMemo(() => {
    return favorites.filter((favorite) => {
      const keyword = search.toLowerCase();

      return (
        favorite.song.title.toLowerCase().includes(keyword) ||
        favorite.song.artist?.stage_name?.toLowerCase().includes(keyword) ||
        favorite.song.album?.title?.toLowerCase().includes(keyword)
      );
    });
  }, [favorites, search]);

  return (
    <Box sx={{ p: 3 }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
        flexWrap="wrap"
        gap={2}
      >
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Favorite Songs
          </Typography>

          <Typography color="text.secondary">
            Listen to the songs you love.
          </Typography>
        </Box>
      </Stack>

      <TextField
        fullWidth
        placeholder="Search favorite songs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{
          mb: 3,
          borderRadius: 2,
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      <Grid container spacing={3}>
        {filteredSongs.length === 0 ? (
          <Grid item xs={12}>
            <Box py={8} textAlign="center">
              <Typography variant="h6">No favorite songs found.</Typography>

              <Typography color="text.secondary">
                Add songs to your favorites to see them here.
              </Typography>
            </Box>
          </Grid>
        ) : (
          filteredSongs.map((favorite) => {
            const song = favorite.song;

            return (
              <Grid item xs={12} sm={6} md={4} lg={3} key={favorite.id}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                    borderRadius: 4,
                    bgcolor: "#161b22",
                    border: "1px solid",
                    borderColor: "divider",
                    transition: "all .35s ease",

                    "&:hover": {
                      transform: "translateY(-6px)",
                      borderColor: "primary.main",
                      boxShadow: "0 14px 35px rgba(0,0,0,.35)",
                    },
                  }}
                >
                  {song.cover_image ? (
                    <CardMedia
                      component="img"
                      image={
                        song.cover_image
                          ? `http://localhost:5000/${song.cover_image}`
                          : song.album?.cover_image
                            ? `http://localhost:5000/${song.album.cover_image}`
                            : "/default-cover.png"
                      }
                      alt={song.title}
                      sx={{
                        height: 260,
                        objectFit: "cover",
                        transition: ".35s",

                        ".MuiCard-root:hover &": {
                          transform: "scale(1.05)",
                        },
                      }}
                    />
                  ) : (
                    <Box
                      display="flex"
                      justifyContent="center"
                      alignItems="center"
                      height={220}
                    >
                      <Avatar
                        sx={{
                          width: 90,
                          height: 90,
                          bgcolor: "primary.main",
                        }}
                      >
                        <MusicNoteRoundedIcon />
                      </Avatar>
                    </Box>
                  )}

                  <CardContent
                    sx={{
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: 1.5,
                    }}
                  >
                    <Typography variant="h6" fontWeight={700} noWrap>
                      {song.title}
                    </Typography>

                    <Typography color="text.secondary">
                      {song.artist?.stage_name || "Unknown Artist"}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" mt={1}>
                      Album: {song.album?.title || "Single"}
                    </Typography>

                    <Typography variant="body2" mt={1}>
                      Duration: {formatDuration(song.duration)}
                    </Typography>
                    <Divider sx={{ my: 2 }} />
                    <Stack
                      direction="row"
                      spacing={1}
                      justifyContent="space-between"
                      sx={{ mb: 2 }}
                    >
                      <Chip
                        icon={<AlbumRoundedIcon />}
                        label={song.album?.title || "Single"}
                        size="small"
                        sx={{
                          maxWidth: 130,
                          "& .MuiChip-label": {
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          },
                        }}
                      />
                      <Chip
                        icon={<FavoriteRoundedIcon />}
                        label="Favorite"
                        color="error"
                        size="small"
                      />

                      <Chip
                        icon={<HeadphonesRoundedIcon />}
                        label={`${song.play_count || 0} Plays`}
                        color="primary"
                        size="small"
                      />
                    </Stack>
                    <Box
                      sx={{
                        bgcolor: "#111827",
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: "#374151",
                        px: 1.5,
                        py: 1.5,
                        minHeight: 72,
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
                        }}
                        onEnded={() => {
                          setPlayingSong(null);
                          setProgress(0);
                        }}
                      />

                      <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                        width="100%"
                      >
                        <IconButton
                          onClick={() => {
                            if (!audioRef.current) return;

                            if (playingSong === song.id) {
                              audioRef.current.pause();
                              setPlayingSong(null);
                            } else {
                              audioRef.current.play();
                              setPlayingSong(song.id);
                            }
                          }}
                          sx={{
                            bgcolor:
                              playingSong === song.id ? "#22c55e" : "#6366f1",
                            color: "#fff",
                            transition: ".25s",

                            "&:hover": {
                              bgcolor:
                                playingSong === song.id ? "#16a34a" : "#4f46e5",
                              transform: "scale(1.08)",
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
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            mb={0.5}
                          >
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {Math.floor(progress / 60)}:
                              {String(Math.floor(progress % 60)).padStart(
                                2,
                                "0",
                              )}
                            </Typography>

                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {Math.floor(duration / 60)}:
                              {String(Math.floor(duration % 60)).padStart(
                                2,
                                "0",
                              )}
                            </Typography>
                          </Box>
                          <Typography
                            variant="caption"
                            sx={{
                              color:
                                playingSong === song.id ? "#22c55e" : "#9ca3af",
                              fontWeight: 700,
                              display: "block",
                              mb: 0.5,
                            }}
                          >
                            {playingSong === song.id ? "Now Playing" : "Paused"}
                          </Typography>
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
                              "& .MuiSlider-thumb": {
                                width: 12,
                                height: 12,
                              },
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
                            sx={{
                              color: "#6366f1",
                              "& .MuiSlider-thumb": {
                                width: 10,
                                height: 10,
                              },
                            }}
                          />
                        </Box>
                      </Stack>
                    </Box>
                  </CardContent>
                  <CardActions
                    sx={{
                      justifyContent: "space-between",
                      px: 2,
                      pb: 2,
                    }}
                  >
                    <Tooltip title="Report">
                      <IconButton
                        color="warning"
                        onClick={() => openReportDialog(song)}
                      >
                        <FlagRoundedIcon />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Remove Favorite">
                      <IconButton
                        color="error"
                        onClick={() => handleRemoveFavorite(song.id)}
                      >
                        <FavoriteBorderRoundedIcon />
                      </IconButton>
                    </Tooltip>
                  </CardActions>
                </Card>
              </Grid>
            );
          })
        )}
      </Grid>
      <Dialog
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Report Song</DialogTitle>

        <DialogContent>
          <TextField
            select
            fullWidth
            label="Reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            margin="normal"
          >
            <MenuItem value="Spam">Spam</MenuItem>

            <MenuItem value="Wrong Metadata">Wrong Metadata</MenuItem>

            <MenuItem value="Copyright">Copyright</MenuItem>

            <MenuItem value="Offensive">Offensive</MenuItem>

            <MenuItem value="Other">Other</MenuItem>
          </TextField>

          <TextField
            fullWidth
            multiline
            rows={4}
            margin="normal"
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setReportOpen(false)}>Cancel</Button>

          <Button variant="contained" color="warning" onClick={submitReport}>
            Submit Report
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Favorites;
