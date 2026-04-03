import React, { useState, useEffect } from 'react';
import { Typography, Grid, Paper, Box, Button, TextField } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const MakerDashboard = () => {
    const navigate = useNavigate();

    const [selectedDate, setSelectedDate] = useState('');
    const [ordersCount, setOrdersCount] = useState(0);
    const [subsCount, setSubsCount] = useState(0);
    const [income, setIncome] = useState(0);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem('swaad_token');
                if (!token) return;

                const headers = { 'Authorization': `Bearer ${token}` };

                // Fetch Orders
                const dateQuery = selectedDate ? `?date=${selectedDate}` : '';
                const ordRes = await fetch(`http://localhost:5000/api/orders/kitchen${dateQuery}`, { headers });
                if (ordRes.ok) {
                    const ordData = await ordRes.json();
                    
                    // Filter orders based on status for active display
                    const allOrders = ordData.orders || [];
                    
                    // For "All time" we show total order count. If date is picked, show orders for that date.
                    setOrdersCount(allOrders.length);

                    // Calculate Income from single orders
                    const calculatedIncome = allOrders.reduce((acc, order) => {
                        // Include all standard non-cancelled orders as projected/earned income
                        if (['delivered', 'pending', 'preparing', 'confirmed', 'out_for_delivery'].includes(order.status)) {
                            return acc + (order.totalAmount || 0);
                        }
                        return acc;
                    }, 0);
                    setIncome(calculatedIncome);
                }

                // Fetch Active Subs
                const subRes = await fetch(`http://localhost:5000/api/subscriptions/kitchen/subscribers`, { headers });
                if (subRes.ok) {
                    const subData = await subRes.json();
                    setSubsCount(subData.count || 0);
                }

            } catch (error) {
                console.error("Failed to load dashboard data", error);
            }
        };

        fetchDashboardData();
    }, [selectedDate]);

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4" gutterBottom>Kitchen Dashboard</Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button variant="outlined" color="primary" onClick={() => navigate('/maker/orders')}>
                        View Orders
                    </Button>
                    <Button variant="contained" color="primary" onClick={() => navigate('/maker/menu')}>
                        Manage Menu & Kitchen
                    </Button>
                </Box>
            </Box>

            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="h6" fontWeight="bold">Filter Metrics by Date:</Typography>
                <TextField 
                    type="date" 
                    size="small" 
                    value={selectedDate} 
                    onChange={(e) => setSelectedDate(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                />
                {selectedDate && (
                    <Button variant="text" color="secondary" onClick={() => setSelectedDate('')}>
                        Clear Filter
                    </Button>
                )}
            </Box>

            <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3, boxShadow: 2, bgcolor: '#FFF3E0' }}>
                        <Typography variant="h6" color="text.secondary">Active Subscribers</Typography>
                        <Typography variant="h3" color="primary" fontWeight="bold">{subsCount}</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3, boxShadow: 2, bgcolor: '#E3F2FD' }}>
                        <Typography variant="h6" color="text.secondary">
                            {selectedDate ? 'Orders for Selected Date' : 'All Orders Total'}
                        </Typography>
                        <Typography variant="h3" color="info.main" fontWeight="bold">{ordersCount}</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3, boxShadow: 2, bgcolor: '#E8F5E9' }}>
                        <Typography variant="h6" color="text.secondary">
                            {selectedDate ? 'Income for Selected Date' : 'Total Projected Income'}
                        </Typography>
                        <Typography variant="h3" color="success.main" fontWeight="bold">₹{income}</Typography>
                        <Typography variant="caption" color="text.secondary">(From Single Orders)</Typography>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default MakerDashboard;
