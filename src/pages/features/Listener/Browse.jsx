import { useEffect, useState } from "react";

import {
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Box,
    TextField,
    InputAdornment,
    Chip,
    Stack,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";

import { getPublishedSongs } from "../../../services/songService";
import { getAlbums } from "../../../services/albumService";
import { ALBUM_DETAILS } from "../../../constants/route_constants";
import {
    getArtists,
    getPublicArtists,
} from "../../../services/artistService";
import { useNavigate } from "react-router-dom";
import { getCategories } from "../../../services/categoryService"
function Browse() {
const navigate = useNavigate();
    const [songs, setSongs] = useState([]);
    const [albums, setAlbums] = useState([]);
    const [artists, setArtists] = useState([]);
    const [categories, setCategories] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            const [
                songsResponse,
                albumsResponse,
                artistsResponse,
                categoriesResponse,
            ] = await Promise.all([

                getPublishedSongs(),

                getAlbums(),

getPublicArtists(),
                getCategories(),

            ]);

setSongs(songsResponse.data.data || []);
setAlbums(albumsResponse.data.data || []);
setArtists(artistsResponse.data.data || []);
setCategories(categoriesResponse.data.data || []);
        } catch (error) {

            console.error(error);

        }

    };

    return (

        <Container
            maxWidth="xl"
            sx={{
                py: 4,
            }}
        >

            <Typography
                variant="h3"
                fontWeight={700}
            >
                Browse
            </Typography>

            <Typography
                color="text.secondary"
                mb={4}
            >
                Discover albums, artists and the latest music.
            </Typography>

            <TextField
                fullWidth
                placeholder="Search..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
                sx={{
                    mb: 5,
                }}
                InputProps={{
                    startAdornment: (

                        <InputAdornment position="start">

                            <SearchRoundedIcon />

                        </InputAdornment>

                    ),
                }}
            />
                        <Typography
                variant="h5"
                fontWeight={700}
                mb={3}
            >
                Latest Songs
            </Typography>

            <Grid
                container
                spacing={3}
                mb={5}
            >

                {songs
                    .filter((song) =>
                        song.title
                            .toLowerCase()
                            .includes(search.toLowerCase())
                    )
                    .slice(0, 6)
                    .map((song) => (

                        <Grid
                            item
                            xs={12}
                            sm={6}
                            md={4}
                            lg={2}
                            key={song.id}
                        >

                            <Card
                                sx={{
                                    height: "100%",
                                    borderRadius: 3,
                                    transition: ".3s",

                                    "&:hover": {
                                        transform: "translateY(-6px)",
                                        boxShadow: 6,
                                    },
                                }}
                            >

                                {song.cover_image ? (

                                    <CardMedia
                                        component="img"
                                        height="180"
                                        image={`http://localhost:5000/${song.cover_image}`}
                                        alt={song.title}
                                    />

                                ) : (

                                    <Box
                                        height={180}
                                        display="flex"
                                        justifyContent="center"
                                        alignItems="center"
                                        bgcolor="grey.200"
                                    >

                                        <MusicNoteRoundedIcon
                                            sx={{
                                                fontSize: 60,
                                            }}
                                        />

                                    </Box>

                                )}

                                <CardContent>

                                    <Typography
                                        fontWeight={700}
                                        noWrap
                                    >
                                        {song.title}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        noWrap
                                    >
                                        {song.artist?.stage_name ||
                                            "Unknown Artist"}
                                    </Typography>

                                    <Stack
                                        direction="row"
                                        spacing={1}
                                        mt={2}
                                        flexWrap="wrap"
                                    >

                                        <Chip
                                            size="small"
                                            color="success"
                                            label={
                                                song.status
                                            }
                                        />

                                        {song.album && (

                                            <Chip
                                                size="small"
                                                label={
                                                    song.album
                                                        .title
                                                }
                                            />

                                        )}

                                    </Stack>

                                </CardContent>

                            </Card>

                        </Grid>

                    ))}

            </Grid>
                        <Typography
                variant="h5"
                fontWeight={700}
                mb={3}
            >
                Browse Albums
            </Typography>

            <Grid
                container
                spacing={3}
                mb={5}
            >

                {albums.slice(0, 6).map((album) => (

                    <Grid
                        item
                        xs={12}
                        sm={6}
                        md={4}
                        lg={2}
                        key={album.id}
                    >

<Card
    onClick={() =>
        navigate(`/artists/${artist.id}`)
    }
    sx={{
        textAlign: "center",
        borderRadius: 3,
        p: 3,
        cursor: "pointer",
        transition: ".3s",

        "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: 6,
        },
    }}
>
                            {album.cover_image ? (

                                <CardMedia
                                    component="img"
                                    height="180"
                                    image={`http://localhost:5000/${album.cover_image}`}
                                    alt={album.title}
                                />

                            ) : (

                                <Box
                                    height={180}
                                    display="flex"
                                    justifyContent="center"
                                    alignItems="center"
                                    bgcolor="grey.200"
                                >

                                    <AlbumRoundedIcon
                                        sx={{
                                            fontSize: 60,
                                        }}
                                    />

                                </Box>

                            )}

                            <CardContent>

                                <Typography
                                    fontWeight={700}
                                    noWrap
                                >
                                    {album.title}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    noWrap
                                >
                                    {album.artist?.stage_name || "Unknown Artist"}
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                ))}

            </Grid>

            <Typography
                variant="h5"
                fontWeight={700}
                mb={3}
            >
                Popular Artists
            </Typography>

            <Grid
                container
                spacing={3}
                mb={5}
            >

                {artists.slice(0, 6).map((artist) => (

                    <Grid
                        item
                        xs={12}
                        sm={6}
                        md={4}
                        lg={2}
                        key={artist.id}
                    >

                        <Card
                            sx={{
                                textAlign: "center",
                                borderRadius: 3,
                                p: 3,
                                cursor: "pointer",

                                "&:hover": {
                                    boxShadow: 6,
                                },
                            }}
                        >

                            <Box
                                display="flex"
                                justifyContent="center"
                                mb={2}
                            >

{artist.profile_picture ? (

    <CardMedia
        component="img"
        image={`http://localhost:5000/${artist.profile_picture}`}
        sx={{
            width: 90,
            height: 90,
            borderRadius: "50%",
            mx: "auto",
        }}
    />

) : (

    <PersonRoundedIcon
        sx={{
            fontSize: 60,
        }}
    />

)}
                            </Box>

                            <Typography
                                fontWeight={700}
                            >
                                {artist.stage_name}
                            </Typography>

                        </Card>

                    </Grid>

                ))}

            </Grid>

            <Typography
                variant="h5"
                fontWeight={700}
                mb={3}
            >
                Browse Categories
            </Typography>

            <Stack
                direction="row"
                spacing={2}
                flexWrap="wrap"
                useFlexGap
                mb={5}
            >

                {categories.map((category) => (

                    <Chip
                        key={category.id}
                        icon={<CategoryRoundedIcon />}
                        label={category.name}
                        color="primary"
                        clickable
                    />

                ))}

            </Stack>
                        <Typography
                variant="h5"
                fontWeight={700}
                mb={3}
            >
                Trending Now
            </Typography>

            <Grid
                container
                spacing={3}
                mb={5}
            >

                {songs
                    .slice(0, 4)
                    .map((song) => (

                        <Grid
                            item
                            xs={12}
                            md={6}
                            key={song.id}
                        >

                            <Card
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    p: 2,
                                    borderRadius: 3,
                                    transition: ".3s",
                                    cursor: "pointer",

                                    "&:hover": {
                                        boxShadow: 6,
                                        transform: "translateY(-4px)",
                                    },
                                }}
                            >

                                {song.cover_image ? (

                                    <CardMedia
                                        component="img"
                                        image={`http://localhost:5000/${song.cover_image}`}
                                        alt={song.title}
                                        sx={{
                                            width: 90,
                                            height: 90,
                                            borderRadius: 2,
                                        }}
                                    />

                                ) : (

                                    <Box
                                        sx={{
                                            width: 90,
                                            height: 90,
                                            borderRadius: 2,
                                            bgcolor: "grey.200",
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                        }}
                                    >

                                        <MusicNoteRoundedIcon />

                                    </Box>

                                )}

                                <Box
                                    ml={2}
                                    flexGrow={1}
                                >

                                    <Typography
                                        fontWeight={700}
                                    >
                                        {song.title}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        {song.artist?.stage_name ||
                                            "Unknown Artist"}
                                    </Typography>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        {song.album?.title ||
                                            "Single"}
                                    </Typography>

                                </Box>

                            </Card>

                        </Grid>

                    ))}

            </Grid>

            <Box
                textAlign="center"
                pb={4}
            >

                <Typography
                    variant="h5"
                    fontWeight={700}
                    mb={2}
                >
                    Explore the Complete Music Library
                </Typography>

                <Typography
                    color="text.secondary"
                    mb={3}
                >
                    Browse all available songs, discover new artists and enjoy your favorite music.
                </Typography>

            </Box>

        </Container>

    );

}

export default Browse;