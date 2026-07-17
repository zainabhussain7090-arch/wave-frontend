import { useEffect, useMemo, useState } from "react";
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
import {
    getPendingReports,
    reviewReport,
} from "../../services/reportService";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import DeleteForeverRoundedIcon from "@mui/icons-material/DeleteForeverRounded";
import ReportProblemRoundedIcon from "@mui/icons-material/ReportProblemRounded";
function ReportedSongs() {
    useEffect(() => {

    fetchReports();

}, []);
const [songs, setSongs] = useState([]);
const fetchReports = async () => {

    try {

        setLoading(true);

        const response = await getPendingReports();

        setSongs(response.data || []);

    } catch (error) {

        console.error(error);

    } finally {

        setLoading(false);

    }

};
const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedSong, setSelectedSong] = useState(null);
    const [open, setOpen] = useState(false);
    const filteredSongs = useMemo(() => {
        return songs
            .filter((song) => {
                const keyword = search.toLowerCase();
                return (
                                        song.song?.title?.toLowerCase().includes(keyword) ||
                    song.song?.artist?.stage_name
    ?.toLowerCase()
    .includes(keyword)||
                    song.reason?.toLowerCase().includes(keyword)

                );
            })
            .filter((song) =>
                statusFilter === "All"
                    ? true
                    : song.status === statusFilter
            );
    }, [songs, search, statusFilter]);
const updateStatus = async (id, status) => {

    try {

        await reviewReport(id, status);

        fetchReports();

    } catch (error) {

        console.error(error);

        alert("Unable to update report.");

    }

};
const chipColor = (status) => {
    switch (status) {
        case "resolved":
            return "success";
        case "rejected":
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
<MenuItem value="pending">
    Pending
</MenuItem>

<MenuItem value="resolved">
    Resolved
</MenuItem>

<MenuItem value="rejected">
    Rejected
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
                                song.status === "reviewed"
                        ).length
                    }`}
                />
                <Chip
                    color="success"
                    label={`Reviewed ${
                        songs.filter(
                            (song) =>
                            song.status === "resolved"
                        ).length
                    }`}
                />
                <Chip
                    color="error"
                    label={`Removed ${
                        songs.filter(
                            (song) =>
                             song.status === "rejected"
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
{song.song?.title}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    mb={2}
                                >
{song.song?.artist?.stage_name || "Unknown Artist"}
                                </Typography>
                                <Divider sx={{ mb: 2 }} />
                                <Typography>
                                    <strong>Reason:</strong>{" "}
                                    {song.reason}
                                </Typography>
                                <Typography sx={{ mt: 1 }}>
<strong>Reporter:</strong>
{song.reporter?.full_name}{" "}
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
                                        song.status === "Resolved"
                                    }
                                    onClick={() =>
                                        updateStatus(
                                            song.id,
                                            "resolved"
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
                                        song.status === "rejected"
                                    }
                                    onClick={() =>
                                        updateStatus(
                                            song.id,
                                            "rejected"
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
{selectedSong.song?.title}
                            </Typography>
                            <Typography>
                                <strong>Artist:</strong>{" "}
{selectedSong.song?.artist?.stage_name}
                            </Typography>
                            <Typography>
                                <strong>Reason:</strong>{" "}
                                {selectedSong.reason}
                            </Typography>
                            <Typography>
{selectedSong.reporter?.full_name}{" "}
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