import {
    Card,
    CardContent,
    Typography
} from "@mui/material";

function CardItem({ title, description, onClick }) {

    return (

        <Card
            onClick={onClick}
            sx={{
                background: "#181818",
                color: "#fff",
                borderRadius: "18px",
                cursor: "pointer",
                transition: "0.3s",
                border: "1px solid #2A2A2A",

                "&:hover": {
                    transform: "translateY(-8px)",
                    border: "1px solid #1DB954",
                    boxShadow: "0 15px 35px rgba(29,185,84,.25)"
                }
            }}
        >

            <CardContent>

                <Typography
                    variant="h5"
                    fontWeight="bold"
                >
                    {title}
                </Typography>

                <Typography
                    sx={{
                        mt: 1,
                        color: "#B3B3B3"
                    }}
                >
                    {description}
                </Typography>

            </CardContent>

        </Card>

    );

}

export default CardItem;