import {
    Card,
    CardContent,
    Typography,
    Box,
    Avatar,
} from "@mui/material";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import LibraryMusicRoundedIcon from "@mui/icons-material/LibraryMusicRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import PlaylistPlayRoundedIcon from "@mui/icons-material/PlaylistPlayRounded";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import ReportRoundedIcon from "@mui/icons-material/ReportRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNote";
import AlbumRoundedIcon from "@mui/icons-material/Album";

function CardItem({
    title,
    description,
    onClick,
}) {

    const iconMap = {
        "Browse": <ExploreRoundedIcon />,
        "Users": <PeopleAltRoundedIcon />,
        "Total Users": <PeopleAltRoundedIcon />,
        "Active Users": <PeopleAltRoundedIcon />,
        "Inactive Users": <PeopleAltRoundedIcon />,
        "Suspended Users": <PeopleAltRoundedIcon />,
        "Admins": <AdminPanelSettingsRoundedIcon />,
        "Admin Management": <AdminPanelSettingsRoundedIcon />,
        "Moderators": <SecurityRoundedIcon />,
        "Artists": <PersonRoundedIcon />,
        "Listeners": <PeopleAltRoundedIcon />,
        "Discover Music": <MusicNoteRoundedIcon />,
        "Music": <LibraryMusicRoundedIcon />,
        "Upload Music": <CloudUploadRoundedIcon />,
        "My Songs": <AlbumRoundedIcon />,
        "Analytics": <AnalyticsRoundedIcon />,
        "Playlists": <PlaylistPlayRoundedIcon />,
        "Favorites": <FavoriteRoundedIcon />,
        "Reports": <ReportRoundedIcon />,
        "Reported Songs": <ReportRoundedIcon />,
        "Permissions": <SecurityRoundedIcon />,
    };

    return (

        <Card
            elevation={0}
            onClick={onClick}
            sx={{
                cursor: "pointer",
                height: "100%",
                borderRadius: 4,
                overflow: "hidden",
background: "background.paper",
border: "1px solid",
borderColor: "divider",
transition: ".3s",
"&:hover": {
    transform: "translateY(-6px)",
    borderColor: "primary.main",
    boxShadow: 8,
},
            }}
        >

            <CardContent sx={{ p: 3 }}>

                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={3}
                >

                    <Avatar
                        sx={{
bgcolor: "primary.main",
color: "#fff",
width: 58,
height: 58,
                        }}
                    >
                        {iconMap[title] || <MusicNoteRoundedIcon />}
                    </Avatar>

                    <ArrowForwardRoundedIcon
                        sx={{
color: "primary.main",
                            transition: ".3s",
                        }}
                    />

                </Box>

                <Typography
                    sx={{
color: "text.secondary",
                        fontWeight: 600,
                        fontSize: 15,
                    }}
                >
                    {title}
                </Typography>

                <Typography
                    sx={{
                        mt: 1,
                        fontSize: 32,
                        fontWeight: 700,
color: "text.primary",
                    }}
                >
                    {description}
                </Typography>

                <Typography
                    sx={{
                        mt: 2,
color: "text.secondary",
                        fontSize: 13,
                    }}
                >
                    Click to open
                </Typography>

            </CardContent>

        </Card>

    );

}

export default CardItem;