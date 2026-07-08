import DashboardLayout from "../../components/DashboardLayout";
import { Card, CardContent, Grid, Typography } from "@mui/material";

function ArtistDashboard() {
    return (

        <DashboardLayout title="🎤 Artist Dashboard">

            <Grid container spacing={3}>

                <Grid item xs={12} md={4}>
                    <Card>
                        <CardContent>
                            <Typography variant="h5">
                                Upload Music
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card>
                        <CardContent>
                            <Typography variant="h5">
                                My Songs
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card>
                        <CardContent>
                            <Typography variant="h5">
                                Analytics
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

            </Grid>

        </DashboardLayout>

    );
}

export default ArtistDashboard;