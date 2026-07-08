import DashboardLayout from "../../components/DashboardLayout";
import {
    Grid,
    Card,
    CardContent,
    Typography
} from "@mui/material";

function ModeratorDashboard() {

    const cards = [
        {
            title: "Reported Songs",
            description: "Review reported songs."
        },
        {
            title: "Artists",
            description: "Manage artist accounts."
        },
        {
            title: "Content Review",
            description: "Approve or reject uploaded content."
        }
    ];

    return (

        <DashboardLayout title="🛠 Moderator Dashboard">

            <Grid container spacing={3}>

                {cards.map((card, index) => (

                    <Grid item xs={12} md={4} key={index}>

                        <Card>

                            <CardContent>

                                <Typography variant="h5">
                                    {card.title}
                                </Typography>

                                <Typography>
                                    {card.description}
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                ))}

            </Grid>

        </DashboardLayout>

    );

}

export default ModeratorDashboard;