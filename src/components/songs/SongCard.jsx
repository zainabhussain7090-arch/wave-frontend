import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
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
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useRef, useState } from "react";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import Slider from "@mui/material/Slider";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import HeadphonesRoundedIcon from "@mui/icons-material/HeadphonesRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
function SongCard({ song, onEdit, onDelete, onStatusChange }) {
  if (!song) return null;
  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(100);
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setPlaying(!playing);
  };
  const statusColor = (status) => {
    switch (status) {
      case "Published":
        return "success";

      case "Draft":
        return "warning";

      case "Archived":
        return "default";

      default:
        return "default";
    }
  };
  return (
    <Paper
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        borderRadius: 2.5,
        bgcolor: "#161b22",
        border: "1px solid",
        borderColor: "divider",
        transition: "all .35s ease",
        "&:hover": {
          transform: "translateY(-5px) scale(1.01)",
          borderColor: "primary.main",
          boxShadow: "0 12px 30px rgba(0,0,0,.28)",
        },
      }}
    >
      {/* Cover Image */}
      <Box
        sx={{
          borderBottom: "1px solid rgba(255,255,255,.08)",
          position: "relative",
          width: "100%",
          height: 210,
          overflow: "hidden",

          "& img": {
            transition: "transform .4s ease",
          },

          "&:hover img": {
            transform: "scale(1.08)",
          },
        }}
      >
        {song.cover_image ? (
          <Box
            component="img"
            src={`http://localhost:5000/${song.cover_image}`}
            alt={song.title}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform .4s ease",
              animation: playing ? "spin 8s linear infinite" : "none",

              "@keyframes spin": {
                from: {
                  transform: "rotate(0deg)",
                },
                to: {
                  transform: "rotate(360deg)",
                },
              },
            }}
          />
        ) : (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              bgcolor: "#252b36",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <MusicNoteRoundedIcon
              sx={{
                fontSize: 90,
                color: "#6b7280",
              }}
            />
          </Box>
        )}

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,.75), transparent)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: 0,
            transition: "0.3s",

            ".playButton": {
              transform: "scale(0.8)",
              transition: "0.3s",
            },

            ".MuiPaper-root:hover &": {
              opacity: 1,
            },

            ".MuiPaper-root:hover & .playButton": {
              transform: "scale(1)",
            },
          }}
        >
          <IconButton
            disableRipple
            className="playButton"
            sx={{
              width: 56,
              height: 56,
              bgcolor: "rgba(99,102,241,.9)",
              color: "#fff",

              "&:hover": {
                bgcolor: "#4f46e5",
              },
            }}
          >
            <PlayArrowRoundedIcon sx={{ fontSize: 30 }} />
          </IconButton>
        </Box>
        <Chip
          label={song.status || "Draft"}
          color={statusColor(song.status)}
          size="small"
          sx={{
            position: "absolute",
            top: 14,
            right: 14,
            fontWeight: 700,
          }}
        />
      </Box>

      <Stack spacing={1.5} sx={{ p: 2 }}>
        <Box>
          <Typography variant="h6" fontWeight={700} noWrap>
            {song.title}
          </Typography>

          <Typography variant="body2" color="text.secondary" noWrap>
            {song.artist?.stage_name || "Unknown Artist"}
          </Typography>
        </Box>

        <Stack direction="row" spacing={1} alignItems="center">
          <AlbumRoundedIcon color="primary" fontSize="small" />

          <Typography variant="body2" color="text.secondary">
            {song.album?.title || "Single"}
          </Typography>
        </Stack>

        <Stack direction="row" spacing={1}>
          <Chip
            icon={<FavoriteRoundedIcon />}
            label={`${song.likeCount || 0} Likes`}
            size="small"
            color="error"
            variant="outlined"
          />

          <Chip
            icon={<HeadphonesRoundedIcon />}
            label={`${song.playCount || 0} Plays`}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Stack>

        <Divider />
        <Box
          sx={{
            bgcolor: "#111827",
            border: "1px solid #2d3748",
            borderRadius: 2,
            p: 0.8,
          }}
        >
          <Box
            sx={{
              bgcolor: "#111827",
              borderRadius: 2,
              p: 1.5,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <audio
              ref={audioRef}
              src={`http://localhost:5000/${song.audio_path}`}
              onLoadedMetadata={() => setDuration(audioRef.current.duration)}
              onTimeUpdate={() => {
                if (audioRef.current) {
                  setProgress(audioRef.current.currentTime);
                }
              }}
              onEnded={() => {
                setPlaying(false);
                setProgress(0);
              }}
            />
            <Stack direction="row" spacing={2} alignItems="center">
              <IconButton
                onClick={togglePlay}
                sx={{
                  bgcolor: playing ? "#22c55e" : "#6366f1",
                  transition: ".25s",

                  animation: playing ? "pulse 1.8s infinite" : "none",

                  "@keyframes pulse": {
                    "0%": {
                      boxShadow: "0 0 0 0 rgba(99,102,241,.5)",
                    },

                    "70%": {
                      boxShadow: "0 0 0 14px rgba(99,102,241,0)",
                    },

                    "100%": {
                      boxShadow: "0 0 0 0 rgba(99,102,241,0)",
                    },
                  },
                  color: "#fff",

                  "&:hover": {
                    bgcolor: "primary.dark",
                  },
                }}
              >
                {playing ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
              </IconButton>

              <Box flex={1}>
                <Box display="flex" justifyContent="space-between" mb={0.5}>
                  <Typography variant="caption" color="text.secondary">
                    {Math.floor(progress / 60)}:
                    {String(Math.floor(progress % 60)).padStart(2, "0")}
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    {Math.floor(duration / 60)}:
                    {String(Math.floor(duration % 60)).padStart(2, "0")}
                  </Typography>
                </Box>
                <Typography
                  variant="caption"
                  sx={{
                    color: playing ? "#22c55e" : "#9ca3af",
                    fontWeight: 700,
                    mb: 0.5,
                    display: "block",
                  }}
                >
                  {playing ? "Now Playing" : "Paused"}
                </Typography>
                <Slider
                  value={progress}
                  max={duration || 1}
                  onChange={(_, value) => {
                    audioRef.current.currentTime = value;
                    setProgress(value);
                  }}
                  sx={{
                    color: "#6366f1",
                    "& .MuiSlider-thumb:hover": {
                      transform: "scale(1.3)",
                    },
                    "& .MuiSlider-thumb": {
                      width: 12,
                      height: 12,
                    },

                    "& .MuiSlider-track": {
                      height: 4,
                    },

                    "& .MuiSlider-rail": {
                      height: 4,
                      opacity: 0.3,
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
                <VolumeUpRoundedIcon
                  sx={{
                    color: "#9ca3af",
                    fontSize: 20,
                  }}
                />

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
                  }}
                />
              </Box>
            </Stack>
          </Box>
        </Box>
        {/* Bottom Actions */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <FormControl
            size="small"
            sx={{
              minWidth: 120,
            }}
          >
            <Select
              value={song.status || "Draft"}
              onChange={(e) => onStatusChange(song.id, e.target.value)}
              displayEmpty
              sx={{
                minWidth: 120,
                height: 34,
                borderRadius: 2,
                fontWeight: 700,
                bgcolor: "#1f2937",
                color:
                  song.status === "Published"
                    ? "#22c55e"
                    : song.status === "Draft"
                      ? "#f59e0b"
                      : "#9ca3af",

                ".MuiOutlinedInput-notchedOutline": {
                  borderColor: "#374151",
                },

                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#6366f1",
                },

                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#6366f1",
                },

                ".MuiSvgIcon-root": {
                  color: "inherit",
                },
              }}
            >
              <MenuItem value="Draft">🟠 Draft</MenuItem>

              <MenuItem value="Published">🟢 Published</MenuItem>

              <MenuItem value="Archived">⚪ Archived</MenuItem>
            </Select>
          </FormControl>
          <Stack direction="row" spacing={1}>
            <IconButton
              color="primary"
              sx={{
                bgcolor: "rgba(25,118,210,.12)",
                transition: "0.25s",

                "&:hover": {
                  bgcolor: playing ? "#22c55e" : "#6366f1",
                  transition: ".25s",
                  color: "#fff",
                },
              }}
              onClick={() => onEdit(song)}
            >
              <EditRoundedIcon />
            </IconButton>
            <IconButton
              disableRipple
              color="error"
              sx={{
                bgcolor: "rgba(244,67,54,.12)",
                transition: "0.25s",

                "&:hover": {
                  bgcolor: "error.main",
                  color: "#fff",
                },
              }}
              onClick={() => onDelete(song.id)}
            >
              <DeleteRoundedIcon />
            </IconButton>
          </Stack>
        </Stack>
      </Stack>
    </Paper>
  );
}

export default SongCard;
