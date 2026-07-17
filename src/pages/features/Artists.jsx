import { useEffect, useMemo, useState } from "react";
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
    Avatar,
    TextField,
    InputAdornment,
    CircularProgress,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";

import { getArtists } from "../../services/artistService";
import { updateUserStatus } from "../../services/userService";

function Artists() {

    const [artists, setArtists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
const [confirmOpen, setConfirmOpen] = useState(false);

const [selectedArtist, setSelectedArtist] = useState(null);

const [newStatus, setNewStatus] = useState("");
    useEffect(() => {

        fetchArtists();

    }, []);

    const fetchArtists = async () => {

        try {

            setLoading(true);

            const response = await getArtists();

            setArtists(response.data.data || []);

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to load artists."
            );

        } finally {

            setLoading(false);

        }

    };

    const handleStatus = async (
        userId,
        status
    ) => {

        try {

            await updateUserStatus(
                userId,
                status
            );

            toast.success(
                "Artist status updated."
            );

            setArtists((prev) =>
                prev.map((artist) =>

                    artist.user.id === userId

                        ? {
                              ...artist,
                              user: {
                                  ...artist.user,
                                  status,
                              },
                          }

                        : artist

                )
            );

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update status."
            );

        }

    };

    const filteredArtists = useMemo(() => {

        return artists.filter((artist) => {

            const keyword = search.toLowerCase();

            return (

                artist.stage_name
                    ?.toLowerCase()
                    .includes(keyword)

                ||

                artist.user?.full_name
                    ?.toLowerCase()
                    .includes(keyword)

                ||

                artist.user?.email
                    ?.toLowerCase()
                    .includes(keyword)

            );

        });

    }, [artists, search]);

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

        <Box sx={{ p: 4 }}>

            <Typography
                variant="h4"
                fontWeight={700}
                mb={3}
            >
                Artist Management
            </Typography>
<TextField
    fullWidth
    sx={{
        mb: 3,
        "& .MuiOutlinedInput-root": {
borderRadius: 5,
border: "1px solid",
borderColor: "divider",
        },
    }}
                placeholder="Search artists..."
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

            <Paper
                elevation={3}
                sx={{
                    borderRadius: 3,
                    overflow: "hidden",
                }}
            >

                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>Artist</TableCell>

                            <TableCell>Email</TableCell>

                            <TableCell>Stage Name</TableCell>

                            <TableCell align="center">
                                Albums
                            </TableCell>

                            <TableCell align="center">
                                Songs
                            </TableCell>

                            <TableCell align="center">
                                Status
                            </TableCell>

                            <TableCell align="center">
                                Action
                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {filteredArtists.length === 0 ? (

                            <TableRow>

                                <TableCell
                                    colSpan={7}
                                    align="center"
                                    sx={{ py: 8 }}
                                >

                                    <Typography
                                        variant="h6"
                                        fontWeight={700}
                                    >
                                        No artists found
                                    </Typography>

                                    <Typography color="text.secondary">
                                        There are no artist profiles available.
                                    </Typography>

                                </TableCell>

                            </TableRow>

                        ) : (

                            filteredArtists.map((artist) => (

                                <TableRow
                                    key={artist.id}
                                    hover
                                >

                                    <TableCell>

                                        <Box
                                            display="flex"
                                            alignItems="center"
                                            gap={2}
                                        >

                                            <Avatar
                                                src={
                                                    artist.profile_picture
                                                        ? `http://localhost:5000/${artist.profile_picture}`
                                                        : ""
                                                }
                                            >
                                                <PersonIcon />
                                            </Avatar>

                                            <Typography fontWeight={600}>
                                                {artist.user?.full_name}
                                            </Typography>

                                        </Box>

                                    </TableCell>

                                    <TableCell>
                                        {artist.user?.email}
                                    </TableCell>

                                    <TableCell>
                                        {artist.stage_name}
                                    </TableCell>

                                    <TableCell align="center">
                                        {artist.albums?.length || 0}
                                    </TableCell>

                                    <TableCell align="center">
                                        {artist.songs?.length || 0}
                                    </TableCell>

                                    <TableCell align="center">

                                        <Chip
                                            label={
                                                artist.user?.status ||
                                                "Active"
                                            }
                                            color={
                                                artist.user?.status ===
                                                "Suspended"
                                                    ? "error"
                                                    : "success"
                                            }
                                            size="small"
                                        />

                                    </TableCell>

                                    <TableCell align="center">

                                        {artist.user?.status === "Suspended" ? (

                                            <Button
                                                variant="contained"
                                                color="success"
                                                size="small"
onClick={() => {

    setSelectedArtist(artist);

    setNewStatus("Active");

    setConfirmOpen(true);

}}
>
                                                Activate
                                            </Button>

                                        ) : (

                                            <Button
                                                variant="contained"
                                                color="error"
                                                size="small"
onClick={() => {

    setSelectedArtist(artist);

    setNewStatus("Suspended");

    setConfirmOpen(true);

}}
>
                                                Suspend
                                            </Button>

                                        )}

                                    </TableCell>

                                </TableRow>

                            ))

                        )}

                    </TableBody>

                </Table>

            </Paper>
<Dialog
    open={confirmOpen}
    onClose={() => setConfirmOpen(false)}
>

    <DialogTitle>

        Confirm Action

    </DialogTitle>

    <DialogContent>

        <Typography>

            Are you sure you want to

            <strong>
                {newStatus === "Suspended"
                    ? " suspend "
                    : " activate "}
            </strong>

            <strong>
                {selectedArtist?.stage_name}
            </strong>

            ?

        </Typography>

    </DialogContent>

    <DialogActions>

        <Button
            onClick={() =>
                setConfirmOpen(false)
            }
        >
            Cancel
        </Button>

        <Button
            color={
                newStatus === "Suspended"
                    ? "error"
                    : "success"
            }
            variant="contained"
            onClick={() => {

                handleStatus(
                    selectedArtist.user.id,
                    newStatus
                );

                setConfirmOpen(false);

            }}
        >
            Confirm
        </Button>

    </DialogActions>

</Dialog>
        </Box>

    );

}

export default Artists;