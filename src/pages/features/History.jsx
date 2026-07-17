import { useEffect, useState, useRef } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  CardMedia,
  CardActions,
  Chip,
  Stack,
  Divider,
  IconButton,
  Tooltip,
  Slider,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Avatar,
  CircularProgress,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FlagRoundedIcon from "@mui/icons-material/FlagRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import HeadphonesRoundedIcon from "@mui/icons-material/HeadphonesRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";

import { getRecentlyPlayed } from "../../services/playService";

function History() {
  const [loading, setLoading] = useState(true);

  const [history, setHistory] = useState([]);
  const audioRef = useRef(null);

  const [playingSong, setPlayingSong] = useState(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(100);

  const [reportOpen, setReportOpen] = useState(false);
  const [selectedSong, setSelectedSong] = useState(null);
  const [reason, setReason] = useState("Spam");
  const [description, setDescription] = useState("");
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await getRecentlyPlayed();

      setHistory(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" py={10}>
        <CircularProgress />
      </Box>
    );
  }
  return (
    <Box
      sx={{
        p: {
          xs: 2,
          md: 3,
        },
      }}
    >
      <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
        Listening History
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Review your recently played songs.
      </Typography>

      {history.length === 0 ? (
        <Typography color="text.secondary">
          No listening history found.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {history.map((play) => {
            const song = play.song;

            return (
              <Grid item xs={12} md={6} lg={4} key={play.id}>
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

                    <Typography variant="body2" color="text.secondary">
                      Album: {song.album?.title || "Single"}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      Played on {new Date(play.played_at).toLocaleString()}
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
                        mx: 2,
                        mb: 2,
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
                        onPlay={() => setPlayingSong(song.id)}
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
                  </CardContent>
                  <CardActions
                    sx={{
                      justifyContent: "space-between",
                      px: 2,
                      pb: 2,
                    }}
                  >
                    <Tooltip title="Report Song">
                      <IconButton color="warning">
                        <FlagRoundedIcon />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Add to Favorites">
                      <IconButton color="error">
                        <FavoriteBorderRoundedIcon />
                      </IconButton>
                    </Tooltip>
                  </CardActions>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
}

export default History;
