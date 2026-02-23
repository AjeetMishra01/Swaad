import React from 'react';
import { Typography, Grid, Paper, Box } from '@mui/material';

const MakerDashboard = () => {
    return (
        <Box>
            <Typography variant="h4" gutterBottom>Kitchen Dashboard</Typography>
            <Grid container spacing={3}>
                <Grid item xs={12} md={3}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h6">Active Subs</Typography>
                        <Typography variant="h3" color="primary">0</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} md={3}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h6">Orders Today</Typography>
                        <Typography variant="h3" color="secondary">0</Typography>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default MakerDashboard;
