import { useEffect, useState } from "react";
import {
    Box,
    Typography,
    TextField,
    Button,
    Grid,
    Card,
    CardMedia,
    CardContent,
    CardActions,
    Chip,
    Stack,
} from "@mui/material";
import {
    getAlbums,
    publishAlbum,
    archiveAlbum,
} from "../../../services/albumService";
import { useNavigate } from "react-router-dom";
import CreateAlbumDialog from "../../../components/albums/CreateAlbumDialog";
import { useSelector } from "react-redux";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import HeadphonesRoundedIcon from "@mui/icons-material/HeadphonesRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
function AlbumManagement() {
    const [albums, setAlbums] = useState([]);
    const [filteredAlbums, setFilteredAlbums] = useState([]);
    const [search, setSearch] = useState("");
const [openCreate, setOpenCreate] = useState(false);
const { user } = useSelector((state) => state.auth);
console.log(user);
    const navigate = useNavigate();

    useEffect(() => {
        fetchAlbums();
    }, []);

    const fetchAlbums = async () => {
        try {
            const response = await getAlbums();

            setAlbums(response.data || []);
            setFilteredAlbums(response.data || []);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        const filtered = albums.filter((album) =>
            album.title.toLowerCase().includes(search.toLowerCase())
        );

        setFilteredAlbums(filtered);
    }, [search, albums]);
const handlePublish = async (id) => {

    try {

        await publishAlbum(id);

        fetchAlbums();

    } catch (error) {

        console.error(error);

    }

};

const handleArchive = async (id) => {

    try {

        await archiveAlbum(id);

        fetchAlbums();

    } catch (error) {

        console.error(error);

    }

};
    return (
        <Box p={3}>
            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
            >
                <Typography variant="h4" fontWeight={700}>
                    Albums
                </Typography>
<Button
    variant="contained"
    onClick={() => setOpenCreate(true)}
>
    Create Album
</Button>
<CreateAlbumDialog
    open={openCreate}
    onClose={() => setOpenCreate(false)}
    onSuccess={fetchAlbums}
    artistId={user?.artist_profile?.id}
/>
            </Box>

            <TextField
                fullWidth
                label="Search Albums"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ mb: 4 }}
            />

            <Grid container spacing={3}>
                {filteredAlbums.map((album) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={album.id}>
                        <Card
onClick={() => navigate(`/albums/${album.id}`)}
sx={{
                                cursor: "pointer",
                                borderRadius: 3,
                                overflow: "hidden",
                                transition: "all .25s ease",
                                boxShadow: 3,
                                "&:hover": {
                                    transform: "translateY(-8px)",
                                    boxShadow: 8,
                                },
                            }}
                        >
                            <CardMedia
                                component="img"
                                height="230"
                                image={
                                    album.cover_image
                                        ? `http://localhost:5000/${album.cover_image}`
                                        : "/default-cover.png"
                                }
                                alt={album.title}
                            />

                            <CardContent>
                                <Typography
                                    variant="h6"
                                    fontWeight={700}
                                    noWrap
                                >
                                    {album.title}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    mt={0.5}
                                >
                                    {album.artist?.stage_name || "-"}
                                </Typography>

<Stack
    direction="row"
    spacing={2}
    mt={2}
    alignItems="center"
>

    <Stack
        direction="row"
        spacing={0.5}
        alignItems="center"
    >

        <AlbumRoundedIcon
            fontSize="small"
            color="primary"
        />

        <Typography
            variant="body2"
        >
            {album.songs?.length || 0}
        </Typography>

    </Stack>

    <Stack
        direction="row"
        spacing={0.5}
        alignItems="center"
    >

        <HeadphonesRoundedIcon
            fontSize="small"
            color="success"
        />

        <Typography
            variant="body2"
        >
            {album.playCount || 0}
        </Typography>

    </Stack>

    <Stack
        direction="row"
        spacing={0.5}
        alignItems="center"
    >

        <FavoriteRoundedIcon
            sx={{
                fontSize: 18,
                color: "#ef4444",
            }}
        />

        <Typography
            variant="body2"
        >
            {album.likeCount || 0}
        </Typography>

    </Stack>

</Stack>
<Box mt={2}>

    <Stack
        direction="row"
        spacing={1}
        alignItems="center"
    >

        <CalendarMonthRoundedIcon
            fontSize="small"
            color="action"
        />

        <Typography
            variant="body2"
            color="text.secondary"
        >

            {album.release_date
                ? new Date(
                      album.release_date
                  ).toLocaleDateString()
                : "No Release Date"}

        </Typography>

    </Stack>

</Box>                            
                                <Stack
    direction="row"
    mt={2}
>

    <Chip
        label={album.status}
        color={
            album.status === "Published"
                ? "success"
                : album.status === "Archived"
                ? "default"
                : "warning"
        }
        size="small"
    />

</Stack>
                            </CardContent>

                            <CardActions sx={{ px: 2, pb: 2 }}>
                                <Button
                                    size="small"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        console.log("Edit", album.id);
                                    }}
                                >
                                    Edit
                                </Button>

                                <Button
                                    color="error"
                                    size="small"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        console.log("Delete", album.id);
                                    }}
                                >
                                    Delete
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}

export default AlbumManagement;