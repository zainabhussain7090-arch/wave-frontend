import DashboardLayout from "../../components/DashboardLayout";
import {
    Grid,
    Card,
    CardContent,
    Typography
} from "@mui/material";

function SuperAdminDashboard() {

    const cards = [
        {
            title: "Manage Users",
            description: "Create, update and remove users."
        },
        {
            title: "Manage Roles",
            description: "Assign roles and permissions."
        },
        {
            title: "Permissions",
            description: "Manage system permissions."
        },
        {
            title: "Reports",
            description: "View platform reports."
        },
        {
            title: "System Settings",
            description: "Manage application settings."
        }
    ];

    return (

        <DashboardLayout title="🛡 Super Admin Dashboard">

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

export default SuperAdminDashboard;