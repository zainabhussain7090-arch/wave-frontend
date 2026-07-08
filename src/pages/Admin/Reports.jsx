import {
    Box,
    Typography,
    Paper,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell
} from "@mui/material";

function Reports() {

    const reports = [
        {
            id: 1,
            reporter: "Ali",
            song: "My Song",
            reason: "Copyright"
        },
        {
            id: 2,
            reporter: "Sara",
            song: "Summer Vibes",
            reason: "Offensive Content"
        }
    ];

    return (

        <Box sx={{ p: 3 }}>

            <Typography
                variant="h4"
                fontWeight="bold"
                mb={3}
            >
                Reports Management
            </Typography>

            <Paper>

                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>ID</TableCell>
                            <TableCell>Reporter</TableCell>
                            <TableCell>Song</TableCell>
                            <TableCell>Reason</TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {reports.map((report) => (

                            <TableRow key={report.id}>

                                <TableCell>{report.id}</TableCell>
                                <TableCell>{report.reporter}</TableCell>
                                <TableCell>{report.song}</TableCell>
                                <TableCell>{report.reason}</TableCell>

                            </TableRow>

                        ))}

                    </TableBody>

                </Table>

            </Paper>

        </Box>

    );

}

export default Reports;