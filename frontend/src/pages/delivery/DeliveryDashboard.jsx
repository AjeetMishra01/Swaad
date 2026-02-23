import React from 'react';
import { Typography, Paper, Box } from '@mui/material';

const DeliveryDashboard = () => {
    return (
        <Box>
            <Typography variant="h4" gutterBottom>Delivery Dashboard</Typography>
            <Paper sx={{ p: 3, mt: 2 }}>
                <Typography variant="h6">Your Route for Today</Typography>
                <Typography variant="body2" color="textSecondary">No deliveries assigned for today.</Typography>
            </Paper>
        </Box>
    );
};

export default DeliveryDashboard;
