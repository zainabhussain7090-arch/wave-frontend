import DashboardLayout from "../../components/DashboardLayout";
import { Card, CardContent, Grid, Typography } from "@mui/material";

function ListenerDashboard() {
    return (

        <DashboardLayout title="🎧 Listener Dashboard">

            <Grid container spacing={3}>

                <Grid item xs={12} md={4}>
                    <Card>
                        <CardContent>
                            <Typography variant="h5">
                                Browse Music
                            </Typography>

                            <Typography>
                                Discover your favourite songs.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card>
                        <CardContent>
                            <Typography variant="h5">
                                My Playlists
                            </Typography>

                            <Typography>
                                Manage your playlists.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card>
                        <CardContent>
                            <Typography variant="h5">
                                Recently Played
                            </Typography>

                            <Typography>
                                View your listening history.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

            </Grid>

        </DashboardLayout>

    );
}

export default ListenerDashboard;