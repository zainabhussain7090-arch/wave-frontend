import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import {
    Box,
    Typography,
    Paper,
    Grid,
    Avatar,
    Chip,
    TextField,
    InputAdornment,
    CircularProgress,
    Divider,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";

import {
    getPublicArtistById,
} from "../../../services/artistService";
function ArtistDetails() {

    const { id } = useParams();

    const [artist, setArtist] = useState(null);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    useEffect(() => {

        fetchArtist();

    }, [id]);

    const fetchArtist = async () => {

        try {

            setLoading(true);

            const response = await getPublicArtistById(id)

setArtist(response.data.data);
        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    const publishedSongs = useMemo(() => {

        if (!artist?.songs) return [];

        return artist.songs.filter(

            song => song.status === "Published"

        );

    }, [artist]);

    const filteredSongs = useMemo(() => {

        return publishedSongs.filter(song =>

            song.title
                .toLowerCase()
                .includes(search.toLowerCase())

        );

    }, [publishedSongs, search]);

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

    if (!artist) {

        return (

            <Typography>

                Artist not found.

            </Typography>

        );

    }

    return (



    <Box p={3}>
<Paper
    sx={{
        p: 4,
        borderRadius: 4,
        mb: 4,
    }}
>

    <Grid
        container
        spacing={4}
        alignItems="center"
    >

        <Grid
            item
            xs={12}
            md={3}
        >

            <Avatar
                src={
                    artist.profile_picture
                        ? `http://localhost:5000/${artist.profile_picture}`
                        : ""
                }
                sx={{
                    width: 180,
                    height: 180,
                    mx: "auto",
                }}
            >

                <PersonRoundedIcon
                    sx={{ fontSize: 90 }}
                />

            </Avatar>

        </Grid>

        <Grid
            item
            xs={12}
            md={9}
        >

            <Typography
                variant="h3"
                fontWeight={700}
            >
                {artist.stage_name}
            </Typography>

            <Typography
                color="text.secondary"
                mt={2}
            >
                {artist.bio || "No biography available."}
            </Typography>

            <Box
                mt={3}
                display="flex"
                gap={1}
                flexWrap="wrap"
            >

                <Chip
                    color="primary"
                    icon={<AlbumRoundedIcon />}
                    label={`${artist.albums?.length || 0} Albums`}
                />

                <Chip
                    color="success"
                    icon={<MusicNoteRoundedIcon />}
                    label={`${publishedSongs.length} Songs`}
                />

                {artist.is_verified && (

                    <Chip
                        color="info"
                        label="Verified Artist"
                    />

                )}

            </Box>

        </Grid>

    </Grid>

</Paper>
    </Box>

);

}

export default ArtistDetails;