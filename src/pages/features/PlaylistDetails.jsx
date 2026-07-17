import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";

import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Button,
  Avatar,
  Stack,
  Slider,
  IconButton,
  Tooltip,
  Divider,
  CircularProgress,
} from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";

import {
  getPlaylist,
  removeSongFromPlaylist,
} from "../../services/playlistService";

function PlaylistDetails() {
  const { id } = useParams();

  const [playlist, setPlaylist] = useState(null);
  const audioRef = useRef(null);

  const [playingSong, setPlayingSong] = useState(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(100);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlaylist();
  }, [id]);

  const fetchPlaylist = async () => {
    try {
      const response = await getPlaylist(id);

      setPlaylist(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const removeSong = async (songId) => {
    try {
      await removeSongFromPlaylist(id, songId);

      setPlaylist((prev) => ({
        ...prev,
        playlistSongs: prev.playlistSongs.filter(
          (item) => item.song.id !== songId,
        ),
      }));
    } catch (error) {
      console.error(error);
    }
  };

  const formatDuration = (seconds) => {
    if (!seconds) return "0:00";

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = seconds % 60;

    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" py={10}>
        <CircularProgress />
      </Box>
    );
  }
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        {playlist.name}
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        {playlist.playlistSongs.length} Songs
      </Typography>

      {playlist.playlistSongs.length === 0 ? (
        <Box textAlign="center" py={10}>
          <Typography variant="h6">This playlist is empty.</Typography>

          <Typography color="text.secondary">
            Add songs from Discover Music.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {playlist.playlistSongs.map((item) => {
            const song = item.song;

            return (
              <Grid item xs={12} md={6} lg={4} key={song.id}>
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
                      height="220"
                      image={`http://localhost:5000/${song.cover_image}`}
                      alt={song.title}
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
                          width: 80,
                          height: 80,
                        }}
                      >
                        <MusicNoteRoundedIcon />
                      </Avatar>
                    </Box>
                  )}

                  <CardContent>
                    <Typography variant="h6" fontWeight={700}>
                      {song.title}
                    </Typography>

                    <Typography color="text.secondary">
                      {song.artist?.stage_name || "Unknown Artist"}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mt: 1,
                      }}
                    >
                      Album: {song.album?.title || "Single"}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        mt: 1,
                        mb: 2,
                      }}
                    >
                      Duration: {formatDuration(song.duration)}
                    </Typography>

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
                    <Button
                      fullWidth
                      color="error"
                      variant="outlined"
                      sx={{
                        mt: 2,
                      }}
                      startIcon={<DeleteRoundedIcon />}
                      onClick={() => removeSong(song.id)}
                    >
                      Remove Song
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
}

export default PlaylistDetails;
