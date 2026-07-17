import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
    Box,
    Typography,
    Paper,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Chip,
    Button,
    Stack,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    CircularProgress,
    TextField,
    InputAdornment,
    Grid,
Card,
CardContent,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import {
    getReports,
    reviewReport,
} from "../../services/reportService";
function Reports() {

    const [reports, setReports] = useState([]);

    const [selectedReport, setSelectedReport] = useState(null);

    const [open, setOpen] = useState(false);

    const [loading, setLoading] = useState(true);
const [search, setSearch] = useState("");
const [filter, setFilter] = useState("All");
    useEffect(() => {

        loadReports();

    }, []);

    const loadReports = async () => {

        try {

            setLoading(true);

const response = await getReports();
setReports(response.data || []);
} catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to load reports."
            );

        } finally {

            setLoading(false);

        }

    };

    const handleReview = async (status) => {

        try {
await reviewReport(
    selectedReport.id,
    status
);

toast.success(
    `Report ${status} successfully.`
);

await loadReports();

setOpen(false);

setSelectedReport(null);
        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Operation failed."
            );

        }

    };
const filteredReports = reports.filter((report) => {

    const keyword = search.toLowerCase();

    const matchesSearch =

        report.song?.title
            ?.toLowerCase()
            .includes(keyword)

        ||

        report.song?.artist?.stage_name
            ?.toLowerCase()
            .includes(keyword)

        ||

        report.reporter?.full_name
            ?.toLowerCase()
            .includes(keyword)

        ||

        report.reason
            ?.toLowerCase()
            .includes(keyword);

    const matchesFilter =

        filter === "All"

            ? true

            : report.status === filter.toLowerCase();

    return matchesSearch && matchesFilter;

});
const stats = {

    total: reports.length,

    pending: reports.filter(
        (r) => r.status === "pending"
    ).length,

    resolved: reports.filter(
        (r) => r.status === "resolved"
    ).length,

    rejected: reports.filter(
        (r) => r.status === "rejected"
    ).length,

};
    if (loading) {

        return (

            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="70vh"
            >

                <CircularProgress />

            </Box>

        );

    }
        return (

        <Box
    sx={{
        p: 4,
        width: "100%",
    }}
>

            <Typography
                variant="h4"
                fontWeight={700}
                mb={3}
            >
<TextField
    fullWidth
    placeholder="Search reports..."
    value={search}
    onChange={(e) =>
        setSearch(e.target.value)
    }
    sx={{ mb: 3 }}
    InputProps={{
        startAdornment: (
            <InputAdornment position="start">
                <SearchIcon />
            </InputAdornment>
        ),
    }}
/>

<Stack
    direction="row"
    spacing={2}
    mb={3}
    flexWrap="wrap"
>

    {["All", "Pending", "Resolved", "Rejected"].map((item) => (

        <Button
            key={item}
            variant={
                filter === item
                    ? "contained"
                    : "outlined"
            }
            onClick={() =>
                setFilter(item)
            }
        >
            {item}
        </Button>

    ))}

</Stack>
                Song Reports
            </Typography>
<Grid container spacing={2} sx={{ mb: 3 }}>

    <Grid item xs={12} sm={6} md={3}>
        <Card>
            <CardContent>
                <Typography color="text.secondary">
                    Total Reports
                </Typography>
                <Typography variant="h4" fontWeight={700}>
                    {stats.total}
                </Typography>
            </CardContent>
        </Card>
    </Grid>

    <Grid item xs={12} sm={6} md={3}>
        <Card>
            <CardContent>
                <Typography color="text.secondary">
                    Pending
                </Typography>
                <Typography
                    variant="h4"
                    color="warning.main"
                    fontWeight={700}
                >
                    {stats.pending}
                </Typography>
            </CardContent>
        </Card>
    </Grid>

    <Grid item xs={12} sm={6} md={3}>
        <Card>
            <CardContent>
                <Typography color="text.secondary">
                    Resolved
                </Typography>
                <Typography
                    variant="h4"
                    color="success.main"
                    fontWeight={700}
                >
                    {stats.resolved}
                </Typography>
            </CardContent>
        </Card>
    </Grid>

    <Grid item xs={12} sm={6} md={3}>
        <Card>
            <CardContent>
                <Typography color="text.secondary">
                    Rejected
                </Typography>
                <Typography
                    variant="h4"
                    color="error.main"
                    fontWeight={700}
                >
                    {stats.rejected}
                </Typography>
            </CardContent>
        </Card>
    </Grid>

</Grid>
<Paper
    elevation={3}
    sx={{
        mt: 3,
        borderRadius: 3,
        overflow: "hidden",
    }}
>
                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>Song</TableCell>

                            <TableCell>Artist</TableCell>

                            <TableCell>Reported By</TableCell>

                            <TableCell>Reason</TableCell>

                            <TableCell>Status</TableCell>

                            <TableCell align="right">
                                Actions
                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {filteredReports.length === 0? (

                            <TableRow>

                                <TableCell
                                    colSpan={6}
                                    align="center"
                                    sx={{ py: 8 }}
                                >

                                    <Typography
                                        variant="h6"
                                        fontWeight={700}
                                    >
                                        🎉 No pending reports
                                    </Typography>

                                    <Typography
                                        color="text.secondary"
                                    >
                                        All reports have been reviewed.
                                    </Typography>

                                </TableCell>

                            </TableRow>

                        ) : (

filteredReports.map((report) => (
                                <TableRow
                                    key={report.id}
                                    hover
                                >

                                    <TableCell>
                                        {report.song?.title}
                                    </TableCell>

                                    <TableCell>
                                        {report.song?.artist?.stage_name ||
                                            "Unknown Artist"}
                                    </TableCell>

                                    <TableCell>
                                        {report.reporter?.full_name}
                                    </TableCell>

                                    <TableCell>
                                        {report.reason}
                                    </TableCell>

                                    <TableCell>

                                        <Chip
                                            label={report.status}
                                            color={
                                                report.status === "pending"
                                                    ? "warning"
                                                    : report.status === "resolved"
                                                    ? "success"
                                                    : "error"
                                            }
                                            size="small"
                                        />

                                    </TableCell>

                                    <TableCell align="right">

                                        <Button
                                            variant="contained"
                                            onClick={() => {

                                                setSelectedReport(report);

                                                setOpen(true);

                                            }}
                                        >
                                            Review
                                        </Button>

                                    </TableCell>

                                </TableRow>

                            ))

                        )}

                    </TableBody>

                </Table>

            </Paper>

            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                fullWidth
                maxWidth="sm"
            >

                <DialogTitle>

                    Review Report

                </DialogTitle>

                <DialogContent>

                    {selectedReport && (

                        <Stack spacing={2} mt={1}>

                            <Typography>

                                <strong>Song:</strong>{" "}
                                {selectedReport.song?.title}

                            </Typography>

                            <Typography>

                                <strong>Artist:</strong>{" "}
                                {selectedReport.song?.artist?.stage_name ||
                                    "Unknown Artist"}

                            </Typography>

                            <Typography>

                                <strong>Reporter:</strong>{" "}
                                {selectedReport.reporter?.full_name}

                            </Typography>

                            <Typography>

                                <strong>Reason:</strong>{" "}
                                {selectedReport.reason}

                            </Typography>

                            <Typography>

                                <strong>Description:</strong>{" "}
                                {selectedReport.description || "-"}

                            </Typography>

                            <Typography>

                                <strong>Reported At:</strong>{" "}

                                {selectedReport.created_at
                                    ? new Date(
                                          selectedReport.created_at
                                      ).toLocaleString()
                                    : "-"}

                            </Typography>

                        </Stack>

                    )}

                </DialogContent>

                <DialogActions>

                    <Button
                        onClick={() => {

                            setOpen(false);

                            setSelectedReport(null);

                        }}
                    >
                        Close
                    </Button>

                    <Button
                        variant="contained"
                        color="error"
                        onClick={() =>
                            handleReview("rejected")
                        }
                    >
                        Reject
                    </Button>

                    <Button
                        variant="contained"
                        color="success"
                        onClick={() =>
                            handleReview("resolved")
                        }
                    >
                        Resolve
                    </Button>

                </DialogActions>

            </Dialog>

        </Box>

    );

}

export default Reports;