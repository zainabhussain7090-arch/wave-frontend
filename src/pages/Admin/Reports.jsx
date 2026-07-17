import { useEffect, useMemo, useState } from "react";
import {
    getReports,
    reviewReport,
} from "../../services/reportService";
import {
    Box,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    Button,
    Chip,
    Stack,
    TextField,
    MenuItem,
    InputAdornment,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    CircularProgress,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import ReportProblemRoundedIcon from "@mui/icons-material/ReportProblemRounded";

function Reports() {

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("All");

    const [page, setPage] = useState(0);

    const [rowsPerPage, setRowsPerPage] = useState(5);

    const [viewOpen, setViewOpen] = useState(false);

    const [selectedReport, setSelectedReport] = useState(null);

    const [reports, setReports] = useState([
        {
            id: 1,
            reporter: "Ali",
            song: "My Song",
            artist: "Ali Artist",
            reason: "Copyright",
            description:
                "This song contains copyrighted material.",
            date: "2026-07-09",
            status: "Pending",
        },
        {
            id: 2,
            reporter: "Sara",
            song: "Summer Vibes",
            artist: "John Doe",
            reason: "Offensive Content",
            description:
                "Contains abusive language and inappropriate content.",
            date: "2026-07-10",
            status: "Pending",
        },
        {
            id: 3,
            reporter: "Ahmed",
            song: "Dreams",
            artist: "Emma",
            reason: "Spam",
            description:
                "Same song uploaded multiple times.",
            date: "2026-07-11",
            status: "Resolved",
        },
    ]);

useEffect(() => {

    fetchReports();

}, []);
const fetchReports = async () => {

    try {

        setLoading(true);

        const response = await getReports();

        setReports(response.data || []);

    } catch (error) {

        console.error(error);

    } finally {

        setLoading(false);

    }

};
const updateStatus = async (id, status) => {

    try {

        await reviewReport(id, status);

        fetchReports();

    } catch (error) {

        console.error(error);

        alert("Unable to update report.");

    }

};
    const filteredReports = useMemo(() => {

        return reports
            .filter((report) => {

                const keyword = search.toLowerCase();

                return (
                    report.reporter
                        .toLowerCase()
                        .includes(keyword) ||
                    report.song
                        .toLowerCase()
                        .includes(keyword) ||
                    report.artist
                        .toLowerCase()
                        .includes(keyword) ||
                    report.reason
                        .toLowerCase()
                        .includes(keyword)
                );

            })
            .filter((report) =>
                statusFilter === "All"
                    ? true
                    : report.status === statusFilter
            );

    }, [reports, search, statusFilter]);

    const paginatedReports = filteredReports.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    const statusColor = (status) => {

        switch (status) {

            case "Resolved":
                return "success";

            case "Rejected":
                return "error";

            default:
                return "warning";

        }

    };

    const openViewDialog = (report) => {

        setSelectedReport(report);

        setViewOpen(true);

    };

    return (

        <Paper
            elevation={3}
            sx={{
                p: 3,
                borderRadius: 5,
            }}
        >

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
                        Reports Management
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        Review, moderate and resolve listener reports.
                    </Typography>

                </Box>

                <Chip
                    color="primary"
                    icon={<ReportProblemRoundedIcon />}
                    label={`${filteredReports.length} Reports`}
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
                    sx={{
                  borderRadius: 3,
                          }}
                    placeholder="Search by reporter, song, artist or reason..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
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
                      minWidth: 180,
                      borderRadius: 3,
                        }}
>

                    <MenuItem value="All">
                        All Reports
                    </MenuItem>

                    <MenuItem value="Pending">
                        Pending
                    </MenuItem>

                    <MenuItem value="Resolved">
                        Resolved
                    </MenuItem>

                    <MenuItem value="Rejected">
                        Rejected
                    </MenuItem>

                </TextField>

            </Stack>

            <Stack
                direction="row"
                spacing={2}
                flexWrap="wrap"
                useFlexGap
                mb={3}
            >

                <Chip
                    color="primary"
                    label={`Total ${reports.length}`}
                />

                <Chip
                    color="warning"
                    label={`Pending ${
                        reports.filter(
                            (r) => r.status === "Pending"
                        ).length
                    }`}
                />

                <Chip
                    color="success"
                    label={`Resolved ${
                        reports.filter(
                            (r) => r.status === "Resolved"
                        ).length
                    }`}
                />

                <Chip
                    color="error"
                    label={`Rejected ${
                        reports.filter(
                            (r) => r.status === "Rejected"
                        ).length
                    }`}
                />

            </Stack>

<TableContainer
    sx={{
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
    }}
>
                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell><strong>ID</strong></TableCell>
                            <TableCell><strong>Reporter</strong></TableCell>
                            <TableCell><strong>Song</strong></TableCell>
                            <TableCell><strong>Artist</strong></TableCell>
                            <TableCell><strong>Reason</strong></TableCell>
                            <TableCell><strong>Description</strong></TableCell>
                            <TableCell><strong>Date</strong></TableCell>
                            <TableCell><strong>Status</strong></TableCell>
                            <TableCell align="center"><strong>Actions</strong></TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>                        {loading ? (

                            <TableRow>

                                <TableCell
                                    colSpan={9}
                                    align="center"
                                >

                                    <Box py={5}>

                                        <CircularProgress />

                                    </Box>

                                </TableCell>

                            </TableRow>

                        ) : paginatedReports.length === 0 ? (

                            <TableRow>

                                <TableCell
                                    colSpan={9}
                                    align="center"
                                >

                                    <Typography py={4}>
                                        No reports found.
                                    </Typography>

                                </TableCell>

                            </TableRow>

                        ) : (

                            paginatedReports.map((report) => (

                                <TableRow
                                    hover
                                    key={report.id}
                                >

                                    <TableCell>
                                        {report.id}
                                    </TableCell>

                                    <TableCell>
                                        <Typography fontWeight={600}>
                                            {report.reporter}
                                        </Typography>
                                    </TableCell>

                                    <TableCell>
                                        {report.song}
                                    </TableCell>

                                    <TableCell>
                                        {report.artist}
                                    </TableCell>

                                    <TableCell>
                                        {report.reason}
                                    </TableCell>

                                    <TableCell>

                                        {report.description.length > 40
                                            ? `${report.description.slice(
                                                  0,
                                                  40
                                              )}...`
                                            : report.description}

                                    </TableCell>

                                    <TableCell>

                                        {new Date(
                                            report.date
                                        ).toLocaleDateString()}

                                    </TableCell>

                                    <TableCell>

                                        <Chip
                                            label={report.status}
                                            color={statusColor(report.status)}
                                            size="small"
                                        />

                                    </TableCell>

                                    <TableCell align="center">

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            justifyContent="center"
                                        >

                                            <Button
                                                size="small"
                                                variant="outlined"
                                                sx={{
    borderRadius: 2,
}}
                                                startIcon={
                                                    <VisibilityRoundedIcon />
                                                }
                                                onClick={() =>
                                                    openViewDialog(report)
                                                }
                                            >
                                                View
                                            </Button>

                                            <Button
                                                size="small"
                                                variant="contained"
                                                sx={{
    borderRadius: 2,
}}
                                                color="success"
                                                startIcon={
                                                    <CheckCircleRoundedIcon />
                                                }
                                                disabled={
                                                    report.status ===
                                                    "Resolved"
                                                }
                                                onClick={() =>
                                                    updateStatus(
                                                        report.id,
                                                        "Resolved"
                                                    )
                                                }
                                            >
                                                Resolve
                                            </Button>

                                            <Button
                                                size="small"
                                                variant="outlined"
                                                sx={{
                                            borderRadius: 2,
                                                      }}
                                                color="error"
                                                startIcon={
                                                    <CancelRoundedIcon />
                                                }
                                                disabled={
                                                    report.status ===
                                                    "Rejected"
                                                }
                                                onClick={() =>
                                                    updateStatus(
                                                        report.id,
                                                        "Rejected"
                                                    )
                                                }
                                            >
                                                Reject
                                            </Button>

                                        </Stack>

                                    </TableCell>

                                </TableRow>

                            ))

                        )}

                    </TableBody>

                </Table>

            </TableContainer>

            <TablePagination
                component="div"
                count={filteredReports.length}
                page={page}
                rowsPerPage={rowsPerPage}
                onPageChange={(event, newPage) =>
                    setPage(newPage)
                }
                onRowsPerPageChange={(event) => {

                    setRowsPerPage(
                        parseInt(event.target.value, 10)
                    );

                    setPage(0);

                }}
                rowsPerPageOptions={[5, 10, 15, 20]}
            />

            <Dialog
                open={viewOpen}
                onClose={() => setViewOpen(false)}
                fullWidth
                maxWidth="sm"
                PaperProps={{
    sx: {
        borderRadius: 4,
    },
}}
            >

                <DialogTitle>

                    Report Details

                </DialogTitle>

                <DialogContent dividers>

                    {selectedReport && (

                        <Stack spacing={2}>

                            <Typography>
                                <strong>Reporter:</strong>{" "}
                                {selectedReport.reporter}
                            </Typography>

                            <Typography>
                                <strong>Song:</strong>{" "}
                                {selectedReport.song}
                            </Typography>

                            <Typography>
                                <strong>Artist:</strong>{" "}
                                {selectedReport.artist}
                            </Typography>

                            <Typography>
                                <strong>Reason:</strong>{" "}
                                {selectedReport.reason}
                            </Typography>

                            <Typography>
                                <strong>Date:</strong>{" "}
                                {new Date(
                                    selectedReport.date
                                ).toLocaleDateString()}
                            </Typography>

                            <Typography>
                                <strong>Status:</strong>{" "}
                                {selectedReport.status}
                            </Typography>

                            <Typography>
                                <strong>Description</strong>
                            </Typography>

                            <Paper
                                variant="outlined"
                                sx={{
                                    p: 2,
bgcolor: "background.default",
                                }}
                            >
                                {selectedReport.description}
                            </Paper>

                        </Stack>

                    )}

                </DialogContent>

                <DialogActions>

                    <Button
                        onClick={() =>
                            setViewOpen(false)
                        }
                    >
                        Close
                    </Button>

                </DialogActions>

            </Dialog>

        </Paper>

    );

}
export default Reports;