import DashboardLayout from "../../components/DashboardLayout";
import {
    Grid,
    Card,
    CardContent,
    Typography
} from "@mui/material";

function AdminDashboard() {

    const cards = [
        {
            title: "Users",
            description: "Manage users."
        },
        {
            title: "Music",
            description: "Manage uploaded music."
        },
        {
            title: "Categories",
            description: "Manage categories."
        },
        {
            title: "Reports",
            description: "View reports."
        }
    ];

    return (

        <DashboardLayout title="👨‍💼 Admin Dashboard">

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

export default AdminDashboard;