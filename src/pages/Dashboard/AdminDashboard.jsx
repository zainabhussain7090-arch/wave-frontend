import DashboardLayout from "../../components/DashboardLayout";
import {
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
    Stack,
    Chip
} from "@mui/material";

import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import LibraryMusicRoundedIcon from "@mui/icons-material/LibraryMusicRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import ReportRoundedIcon from "@mui/icons-material/ReportRounded";

function AdminDashboard() {

    const cards = [
        {
            title: "Users",
            value: "128",
            subtitle: "Registered users",
            icon: <PeopleAltRoundedIcon />,
            color: "#2563EB"
        },
        {
            title: "Music",
            value: "452",
            subtitle: "Uploaded songs",
            icon: <LibraryMusicRoundedIcon />,
            color: "#8B5CF6"
        },
        {
            title: "Categories",
            value: "18",
            subtitle: "Available categories",
            icon: <CategoryRoundedIcon />,
            color: "#10B981"
        },
        {
            title: "Reports",
            value: "09",
            subtitle: "Pending reports",
            icon: <ReportRoundedIcon />,
            color: "#EF4444"
        }
    ];

    return (
        <DashboardLayout>

            <Box mb={4}>

                <Typography
                    variant="h4"
                    fontWeight={700}
                    color="white"
                >
                    Admin Dashboard
                </Typography>

                <Typography
                    color="#94A3B8"
                    mt={1}
                >
                    Manage users, music, categories and reports from one place.
                </Typography>

            </Box>

            <Grid container spacing={3}>

                {cards.map((card) => (

                    <Grid
                        item
                        xs={12}
                        sm={6}
                        lg={3}
                        key={card.title}
                    >

                        <Card
                            sx={{
                                borderRadius: 4,
                                background: "#1E293B",
                                color: "#fff",
                                transition: ".3s",
                                border: "1px solid rgba(255,255,255,.06)",

                                "&:hover": {
                                    transform: "translateY(-6px)",
                                    boxShadow: "0 20px 45px rgba(0,0,0,.35)"
                                }
                            }}
                        >

                            <CardContent>

                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    mb={3}
                                >

                                    <Box
                                        sx={{
                                            width: 58,
                                            height: 58,
                                            borderRadius: 3,
                                            bgcolor: card.color,
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center"
                                        }}
                                    >
                                        {card.icon}
                                    </Box>

                                    <Chip
                                        label="Active"
                                        color="success"
                                        size="small"
                                    />

                                </Stack>

                                <Typography
                                    color="#CBD5E1"
                                    fontSize={15}
                                >
                                    {card.title}
                                </Typography>

                                <Typography
                                    fontWeight={700}
                                    fontSize={36}
                                    mt={1}
                                >
                                    {card.value}
                                </Typography>

                                <Typography
                                    color="#94A3B8"
                                    mt={1}
                                >
                                    {card.subtitle}
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                ))}

            </Grid>

        </DashboardLayout>
    );

}

export default AdminDashboard;