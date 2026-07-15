import { useMemo, useState } from "react";

import {
    Box,
    Typography,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    Chip,
    Divider,
    TextField,
    Stack,
    MenuItem,
    InputAdornment,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import DeleteForeverRoundedIcon from "@mui/icons-material/DeleteForeverRounded";
import ReportProblemRoundedIcon from "@mui/icons-material/ReportProblemRounded";

function ReportedSongs() {

    const [songs, setSongs] = useState([
        {
            id: 1,
            title: "Summer Vibes",
            artist: "John Doe",
            reports: 6,
            reason: "Offensive Content",
            description:
                "Multiple listeners reported abusive language in this song.",
            status: "Pending",
        },
        {
            id: 2,
            title: "Broken Dreams",
            artist: "Ali Khan",
            reports: 3,
            reason: "Copyright",
            description:
                "Possible copyright infringement reported.",
            status: "Pending",
        },
        {
            id: 3,
            title: "Night Drive",
            artist: "Emma",
            reports: 2,
            reason: "Spam",
            description:
                "Duplicate uploads detected.",
            status: "Reviewed",
        },
    ]);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("All");

    const [selectedSong, setSelectedSong] = useState(null);

    const [open, setOpen] = useState(false);

    const filteredSongs = useMemo(() => {

        return songs
            .filter((song) => {

                const keyword = search.toLowerCase();

                return (

                    song.title.toLowerCase().includes(keyword) ||

                    song.artist.toLowerCase().includes(keyword) ||

                    song.reason.toLowerCase().includes(keyword)

                );

            })
            .filter((song) =>

                statusFilter === "All"

                    ? true

                    : song.status === statusFilter

            );

    }, [songs, search, statusFilter]);

    const updateStatus = (id, status) => {

        setSongs((prev) =>
            prev.map((song) =>
                song.id === id
                    ? {
                          ...song,
                          status,
                      }
                    : song
            )
        );

    };

    const chipColor = (status) => {

        switch (status) {

            case "Reviewed":
                return "success";

            case "Removed":
                return "error";

            default:
                return "warning";

        }

    };

    return (

        <Box sx={{ p: 3 }}>

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
                gap={2}
                mb={3}
            >

                <Box>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        Reported Songs
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        Review and moderate reported songs.
                    </Typography>

                </Box>

                <Chip
                    color="primary"
                    icon={<ReportProblemRoundedIcon />}
                    label={`${filteredSongs.length} Songs`}
                />

            </Stack>

            <Stack
                direction={{
                    xs: "column",
                    md: "row",
                }}
                spacing={2}
                mb={3}
            >

                <TextField
                    fullWidth
                    placeholder="Search reported songs..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    }}
                />

                <TextField
                    select
                    value={statusFilter}
                    onChange={(e) =>
                        setStatusFilter(e.target.value)
                    }
                    sx={{
                        width: 180,
                    }}
                >

                    <MenuItem value="All">
                        All
                    </MenuItem>

                    <MenuItem value="Pending">
                        Pending
                    </MenuItem>

                    <MenuItem value="Reviewed">
                        Reviewed
                    </MenuItem>

                    <MenuItem value="Removed">
                        Removed
                    </MenuItem>

                </TextField>

            </Stack>

            <Stack
                direction="row"
                spacing={2}
                mb={3}
                flexWrap="wrap"
                useFlexGap
            >

                <Chip
                    color="primary"
                    label={`Total ${songs.length}`}
                />

                <Chip
                    color="warning"
                    label={`Pending ${
                        songs.filter(
                            (song) =>
                                song.status === "Pending"
                        ).length
                    }`}
                />

                <Chip
                    color="success"
                    label={`Reviewed ${
                        songs.filter(
                            (song) =>
                                song.status === "Reviewed"
                        ).length
                    }`}
                />

                <Chip
                    color="error"
                    label={`Removed ${
                        songs.filter(
                            (song) =>
                                song.status === "Removed"
                        ).length
                    }`}
                />

            </Stack>

            <Grid container spacing={3}>                {filteredSongs.map((song) => (

                    <Grid
                        item
                        xs={12}
                        md={6}
                        lg={4}
                        key={song.id}
                    >

                        <Card
                            elevation={3}
                            sx={{
                                borderRadius: 3,
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >

                            <CardContent
                                sx={{
                                    flexGrow: 1,
                                }}
                            >

                                <Typography
                                    variant="h6"
                                    fontWeight={700}
                                >
                                    {song.title}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    mb={2}
                                >
                                    {song.artist}
                                </Typography>

                                <Divider sx={{ mb: 2 }} />

                                <Typography>
                                    <strong>Reason:</strong>{" "}
                                    {song.reason}
                                </Typography>

                                <Typography sx={{ mt: 1 }}>
                                    <strong>Total Reports:</strong>{" "}
                                    {song.reports}
                                </Typography>

                                <Box mt={2}>

                                    <Chip
                                        label={song.status}
                                        color={chipColor(song.status)}
                                    />

                                </Box>

                            </CardContent>

                            <CardActions
                                sx={{
                                    px: 2,
                                    pb: 2,
                                    pt: 0,
                                    flexDirection: "column",
                                    gap: 1,
                                }}
                            >

                                <Button
                                    fullWidth
                                    variant="outlined"
                                    startIcon={
                                        <VisibilityRoundedIcon />
                                    }
                                    onClick={() => {

                                        setSelectedSong(song);

                                        setOpen(true);

                                    }}
                                >
                                    View Details
                                </Button>

                                <Button
                                    fullWidth
                                    variant="contained"
                                    color="success"
                                    startIcon={
                                        <CheckCircleRoundedIcon />
                                    }
                                    disabled={
                                        song.status === "Reviewed"
                                    }
                                    onClick={() =>
                                        updateStatus(
                                            song.id,
                                            "Reviewed"
                                        )
                                    }
                                >
                                    Mark Reviewed
                                </Button>

                                <Button
                                    fullWidth
                                    variant="outlined"
                                    color="error"
                                    startIcon={
                                        <DeleteForeverRoundedIcon />
                                    }
                                    disabled={
                                        song.status === "Removed"
                                    }
                                    onClick={() =>
                                        updateStatus(
                                            song.id,
                                            "Removed"
                                        )
                                    }
                                >
                                    Remove Song
                                </Button>

                            </CardActions>

                        </Card>

                    </Grid>

                ))}

            </Grid>            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                fullWidth
                maxWidth="sm"
            >

                <DialogTitle>

                    Report Details

                </DialogTitle>

                <DialogContent dividers>

                    {selectedSong && (

                        <Stack spacing={2}>

                            <Typography>

                                <strong>Song:</strong>{" "}

                                {selectedSong.title}

                            </Typography>

                            <Typography>

                                <strong>Artist:</strong>{" "}

                                {selectedSong.artist}

                            </Typography>

                            <Typography>

                                <strong>Reason:</strong>{" "}

                                {selectedSong.reason}

                            </Typography>

                            <Typography>

                                <strong>Total Reports:</strong>{" "}

                                {selectedSong.reports}

                            </Typography>

                            <Typography>

                                <strong>Status:</strong>{" "}

                                <Chip
                                    size="small"
                                    label={selectedSong.status}
                                    color={chipColor(
                                        selectedSong.status
                                    )}
                                    sx={{ ml: 1 }}
                                />

                            </Typography>

                            <Divider />

                            <Typography
                                variant="subtitle2"
                                fontWeight={600}
                            >
                                Description
                            </Typography>

                            <Paper
                                variant="outlined"
                                sx={{
                                    p: 2,
                                    bgcolor: "grey.50",
                                }}
                            >

                                {selectedSong.description}

                            </Paper>

                        </Stack>

                    )}

                </DialogContent>

                <DialogActions>

                    <Button
                        onClick={() =>
                            setOpen(false)
                        }
                    >
                        Close
                    </Button>

                </DialogActions>

            </Dialog>

        </Box>

    );

}

export default ReportedSongs;