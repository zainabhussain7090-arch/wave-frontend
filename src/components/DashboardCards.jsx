import { Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import CardItem from "./CardItem";
import { getDashboardStats } from "../services/userService";

function DashboardCards({ cards }) {

    const navigate = useNavigate();

    const [stats, setStats] = useState({

        totalUsers: 0,
        activeUsers: 0,
        inactiveUsers: 0,
        suspendedUsers: 0,
        admins: 0,
        moderators: 0,
        artists: 0,
        listeners: 0

    });

    useEffect(() => {

        fetchDashboardStats();

    }, []);

    const fetchDashboardStats = async () => {

        try {

            const response = await getDashboardStats();

            setStats(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    const updatedCards = cards.map((card) => {

        switch (card.title) {

            case "Total Users":
                return {
                    ...card,
                    description: stats.totalUsers.toString()
                };

            case "Active Users":
                return {
                    ...card,
                    description: stats.activeUsers.toString()
                };

            case "Inactive Users":
                return {
                    ...card,
                    description: stats.inactiveUsers.toString()
                };

            case "Suspended Users":
                return {
                    ...card,
                    description: stats.suspendedUsers.toString()
                };

            case "Admins":
                return {
                    ...card,
                    description: stats.admins.toString()
                };

            case "Moderators":
                return {
                    ...card,
                    description: stats.moderators.toString()
                };

            case "Artists":
                return {
                    ...card,
                    description: stats.artists.toString()
                };

            case "Listeners":
                return {
                    ...card,
                    description: stats.listeners.toString()
                };

            default:
                return card;

        }

    });

    return (

        <Grid container spacing={3} sx={{ mt: 1 }}>

            {updatedCards.map((card, index) => (

                <Grid
                    item
                    xs={12}
                    sm={6}
                    md={4}
                    key={index}
                >

                    <CardItem
    title={card.title}
    description={card.description}
    onClick={() => navigate(card.path)}
/>

                </Grid>

            ))}

        </Grid>

    );

}

export default DashboardCards;