import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Card,
    CardContent,
    Button,
    IconButton,
    Paper,
    BottomNavigation,
    BottomNavigationAction,
    Chip,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import SubscriptionsIcon from '@mui/icons-material/Subscriptions';
import PersonIcon from '@mui/icons-material/Person';
import { useNavigate } from 'react-router-dom';

const ActiveSubscriptions = () => {
    const navigate = useNavigate();
    const [bottomNavValue, setBottomNavValue] = useState(2);

    const subscriptions = [
        {
            id: 1,
            kitchenName: "Mama's Kitchen",
            schedule: 'Wed & Fri for Lunch',
            nextDelivery: 'Next Delivery: Wed, May 15, 9:40 AM',
        },
        {
            id: 2,
            kitchenName: 'Spice & Spoon',
            schedule: 'Mon to Lunch-Tues',
            nextDelivery: 'Next Delivery: Thu, May 16, 1:30 PM',
        },
        {
            id: 3,
            kitchenName: 'Healthy Bites Home',
            schedule: 'Vegetarian Tiffin Flat',
            nextDelivery: 'Next Delivery: Fri, May 17, 8:00 AM',
        },
    ];

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#F5F5F5', pb: { xs: 8, md: 0 } }}>
            {/* Header */}
            <Paper
                sx={{
                    bgcolor: 'white',
                    borderRadius: 0,
                    boxShadow: 1,
                    p: 2,
                }}
            >
                <Typography variant="h6" fontWeight="bold">
                    Active Subscriptions
                </Typography>
            </Paper>

            <Container maxWidth="md" sx={{ pt: 3, px: { xs: 2, md: 3 } }}>
                {/* Summary Card */}
                <Card
                    sx={{
                        bgcolor: '#FF5722',
                        color: 'white',
                        borderRadius: 3,
                        mb: 3,
                        boxShadow: '0 4px 12px rgba(255, 87, 34, 0.3)',
                    }}
                >
                    <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                            <Typography variant="body2" sx={{ opacity: 0.9, mb: 0.5 }}>
                                Active Plans
                            </Typography>
                            <Typography variant="h4" fontWeight="bold">
                                Plans: {subscriptions.length}
                            </Typography>
                        </Box>
                        <Box sx={{ textAlign: 'right' }}>
                            <Typography variant="body2" sx={{ opacity: 0.9, mb: 0.5 }}>
                                Total Amount
                            </Typography>
                            <Typography variant="h4" fontWeight="bold">
                                ₹450
                            </Typography>
                        </Box>
                        <IconButton sx={{ color: 'white' }}>
                            <EditIcon />
                        </IconButton>
                    </CardContent>
                </Card>

                {/* Subscription Cards */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {subscriptions.map((sub) => (
                        <Card
                            key={sub.id}
                            sx={{
                                borderRadius: 3,
                                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                transition: 'transform 0.2s',
                                '&:hover': {
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                },
                            }}
                        >
                            <CardContent sx={{ p: 2.5 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                                            {sub.kitchenName}
                                        </Typography>
                                        <Chip
                                            label={sub.schedule}
                                            size="small"
                                            sx={{
                                                bgcolor: '#E8F5E9',
                                                color: '#2E7D32',
                                                fontWeight: 600,
                                                mb: 1,
                                            }}
                                        />
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                            {sub.nextDelivery}
                                        </Typography>
                                    </Box>
                                </Box>

                                <Button
                                    fullWidth
                                    variant="contained"
                                    onClick={() => navigate('/customer/meals/customize')}
                                    sx={{
                                        bgcolor: '#FF5722',
                                        color: 'white',
                                        fontWeight: 'bold',
                                        borderRadius: 2,
                                        mt: 2,
                                        textTransform: 'none',
                                        '&:hover': {
                                            bgcolor: '#E64A19',
                                        },
                                    }}
                                >
                                    Manage Plan
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            </Container>

            {/* Bottom Navigation - Mobile Only */}
            <Paper
                sx={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    display: { xs: 'block', md: 'none' },
                    zIndex: 1000,
                }}
                elevation={3}
            >
                <BottomNavigation
                    value={bottomNavValue}
                    onChange={(event, newValue) => {
                        setBottomNavValue(newValue);
                        if (newValue === 0) navigate('/customer/browse');
                        if (newValue === 1) navigate('/customer/browse');
                        if (newValue === 2) navigate('/customer/subscriptions');
                        if (newValue === 3) navigate('/customer/profile');
                    }}
                    showLabels
                >
                    <BottomNavigationAction label="Home" icon={<HomeIcon />} />
                    <BottomNavigationAction label="Browse" icon={<SearchIcon />} />
                    <BottomNavigationAction label="Subscriptions" icon={<SubscriptionsIcon />} />
                    <BottomNavigationAction label="Profile" icon={<PersonIcon />} />
                </BottomNavigation>
            </Paper>
        </Box>
    );
};

export default ActiveSubscriptions;
