import { Grid, Skeleton } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

import CardItem from "./CardItem";
import { getDashboardStats } from "../services/userService";

function DashboardCards({ cards = [] }) {

    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalUsers: 0,
        activeUsers: 0,
        inactiveUsers: 0,
        suspendedUsers: 0,
        admins: 0,
        moderators: 0,
        artists: 0,
        listeners: 0,
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchDashboardStats();
    }, []);

    const fetchDashboardStats = async () => {

        try {

            setLoading(true);

            const response = await getDashboardStats();

            setStats(response.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    const statMap = {
        "Total Users": stats.totalUsers,
        "Active Users": stats.activeUsers,
        "Inactive Users": stats.inactiveUsers,
        "Suspended Users": stats.suspendedUsers,
        "Admins": stats.admins,
        "Moderators": stats.moderators,
        "Artists": stats.artists,
        "Listeners": stats.listeners,
    };

    const updatedCards = useMemo(() => {

        return cards.map((card) => ({

            ...card,

            description:
                statMap[card.title] !== undefined
                    ? statMap[card.title].toString()
                    : card.description,

        }));

    }, [cards, stats]);

    if (loading) {

        return (

<Grid
    container
    spacing={3}
    alignItems="stretch"
>
                {[1, 2, 3].map((item) => (

                    <Grid
                        item
                        xs={12}
                        sm={6}
                        md={4}
                        key={item}
                    >

                        <Skeleton
                            variant="rounded"
                            height={180}
                        />

                    </Grid>

                ))}

            </Grid>

        );

    }

    return (

<Grid
    container
    spacing={3}
    alignItems="stretch"
>
            {updatedCards.map((card) => (

                <Grid
                    item
                    xs={12}
                    sm={6}
                    md={4}
                    key={card.title}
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