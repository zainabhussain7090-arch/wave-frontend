import {
    Avatar,
    Box,
    Button,
    Chip,
    Divider,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import { IconButton } from "@mui/material";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import HeadphonesRoundedIcon from "@mui/icons-material/HeadphonesRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";

function SongCard({
    song,
    onEdit,
    onDelete,
}) {console.log(song);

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

    if (!song) {

        return null;

    }

    return (

        <Paper
            elevation={0}
            sx={{
                mb: 3,
            p: {
    xs: 2,
    md: 3,
},
                borderRadius: 5,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                transition: "0.25s",

                "&:hover": {
                    borderColor: "primary.main",
                    transform: "translateY(-4px)",
                },
            }}
        >

<Stack
    direction={{ xs: "column", md: "row" }}
    spacing={3}
    alignItems={{ xs: "center", md: "flex-start" }}
>
                {song.cover_image ? (

                    <Avatar
                        variant="rounded"
src={
    song.cover_image
        ? `http://localhost:5000/${song.cover_image}`
        : `http://localhost:5000/${song.album?.cover_image}`
}
                        sx={{
                            width: 120,
                            height: 120,
                            borderRadius: 3,
                        }}
                    />

                ) : (

                    <Avatar
                        variant="rounded"
                        sx={{
                            width: 120,
                            height: 120,
                            borderRadius: 3,
                            bgcolor: "#313244",
                        }}
                    >

                        <MusicNoteRoundedIcon
                            sx={{
                                fontSize: 44,
                            }}
                        />

                    </Avatar>

                )}

                <Box
    sx={{
        flex: 1,
        width: "100%",
    }}
>                <Stack
    direction={{ xs: "column", md: "row" }}
    justifyContent="space-between"
    alignItems={{ xs: "flex-start", md: "center" }}
    spacing={2}
>

                        <Box>

                            <Typography
                                variant="h5"
                                fontWeight={700}
                            >
                                {song.title}
                            </Typography>

                            <Typography
                                variant="body1"
                                color="text.secondary"
                                sx={{ mt: .5 }}
                            >
                                {song.artist?.stage_name || "Unknown Artist"}
                            </Typography>

                        </Box>

                        <Chip
                            label={song.status || "Draft"}
                            color={statusColor(song.status)}
                            size="small"
                        />

                    </Stack>

<Stack
    direction="row"
    spacing={4}
    flexWrap="wrap"
    useFlexGap
    sx={{ mt: 2 }}
>
                        <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                        >

                            <AlbumRoundedIcon
                                fontSize="small"
                            />

                            <Typography variant="body2">
                                {song.album?.title || "Single"}
                            </Typography>

                        </Stack>

                        <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                        >

                            <HeadphonesRoundedIcon
                                color="primary"
                                fontSize="small"
                            />

                            <Typography variant="body2">
                                {song.playCount} Plays
                            </Typography>

                        </Stack>

                        <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                        >

                            <FavoriteRoundedIcon
                                sx={{
                                    color: "#ef4444",
                                    fontSize: 18,
                                }}
                            />

                            <Typography variant="body2">
                                {song.likeCoun} Likes
                            </Typography>

                        </Stack>

                    </Stack>

                    <Divider
                        sx={{ my: 2.5 }}
                    />

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
<audio
    controls
    style={{
        width: 320,
        maxWidth: "100%",
        height: 38,
        borderRadius: "20px",
    }}
>
    <source
src={`http://localhost:5000/${song.audio_path}`}
/>
</audio>
                        <Stack
                            direction="row"
                            spacing={1.5}
                        >

<IconButton
    color="primary"
    onClick={() => onEdit(song)}
>
    <EditRoundedIcon />
</IconButton>
                            <Button
                                variant="outlined"
                                color="error"
                                startIcon={<DeleteRoundedIcon />}
                                onClick={() => onDelete(song.id)}
                            >
                                Delete
                            </Button>

                        </Stack>

                    </Stack>

                </Box>

            </Stack>

        </Paper>

    );

}

export default SongCard;