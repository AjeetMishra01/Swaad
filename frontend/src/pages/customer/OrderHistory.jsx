import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Card,
    CardContent,
    Button,
    IconButton,
    Tabs,
    Tab,
    Paper,
    Chip,
    Avatar,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FilterListIcon from '@mui/icons-material/FilterList';
import StarIcon from '@mui/icons-material/Star';
import { useNavigate } from 'react-router-dom';

const OrderHistory = () => {
    const navigate = useNavigate();
    const [selectedTab, setSelectedTab] = useState(0);

    const tabs = ['Last 7 Days', 'Monthly', 'Kitchen'];

    const orders = [
        {
            id: 1,
            kitchenName: "Auntie's Tiffin",
            dishName: 'Paneer Bhurji & Roti',
            deliveredDate: 'Oct 26, 2023',
            image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&auto=format&fit=crop',
            canReorder: true,
            canRate: true,
        },
        {
            id: 2,
            kitchenName: "Sharma Ji's Kitchen",
            dishName: 'Dal Makhani & Rice',
            deliveredDate: 'Oct 23, 2023',
            image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&auto=format&fit=crop',
            canReorder: true,
            canRate: false,
        },
        {
            id: 3,
            kitchenName: 'Spice Route Home',
            dishName: 'Chicken Biryani & Raita',
            deliveredDate: 'Oct 19, 2023',
            image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&auto=format&fit=crop',
            canReorder: false,
            canRate: true,
        },
        {
            id: 4,
            kitchenName: "Mamma's Meals",
            dishName: 'Vegetable Thali',
            deliveredDate: 'Oct 15, 2023',
            image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&auto=format&fit=crop',
            canReorder: true,
            canRate: false,
        },
    ];

    const OrderCard = ({ order }) => (
        <Card
            sx={{
                borderRadius: 3,
                mb: 2,
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s',
                '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                },
            }}
        >
            <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    {/* Order Image */}
                    <Avatar
                        src={order.image}
                        alt={order.dishName}
                        variant="rounded"
                        sx={{
                            width: 100,
                            height: 100,
                            borderRadius: 2,
                        }}
                    />

                    {/* Order Details */}
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            {order.kitchenName} - {order.dishName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            Delivered on {order.deliveredDate}
                        </Typography>

                        {/* Action Buttons */}
                        <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
                            {order.canReorder && (
                                <Button
                                    variant="contained"
                                    size="small"
                                    onClick={() => navigate('/customer/browse')}
                                    sx={{
                                        bgcolor: '#FF5722',
                                        color: 'white',
                                        fontWeight: 'bold',
                                        borderRadius: 2,
                                        textTransform: 'none',
                                        px: 2,
                                        '&:hover': {
                                            bgcolor: '#E64A19',
                                        },
                                    }}
                                >
                                    Reorder
                                </Button>
                            )}
                            {order.canRate && (
                                <Button
                                    variant="outlined"
                                    size="small"
                                    sx={{
                                        color: '#FF5722',
                                        borderColor: '#FF5722',
                                        fontWeight: 'bold',
                                        borderRadius: 2,
                                        textTransform: 'none',
                                        px: 2,
                                        '&:hover': {
                                            borderColor: '#E64A19',
                                            bgcolor: '#FFF3E0',
                                        },
                                    }}
                                >
                                    Rate Meal
                                </Button>
                            )}
                        </Box>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#F5F5F5', pb: 4 }}>
            {/* Header */}
            <Paper
                sx={{
                    bgcolor: 'white',
                    borderRadius: 0,
                    boxShadow: 1,
                    position: 'sticky',
                    top: 0,
                    zIndex: 100,
                }}
            >
                <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <IconButton onClick={() => navigate('/customer/browse')}>
                            <ArrowBackIcon />
                        </IconButton>
                        <Typography variant="h6" fontWeight="bold">
                            Past Orders
                        </Typography>
                    </Box>
                    <IconButton>
                        <FilterListIcon />
                    </IconButton>
                </Box>

                {/* Filter Tabs */}
                <Box sx={{ px: 2, pb: 1 }}>
                    <Tabs
                        value={selectedTab}
                        onChange={(e, newValue) => setSelectedTab(newValue)}
                        variant="fullWidth"
                        sx={{
                            bgcolor: '#FFF3E0',
                            borderRadius: 3,
                            p: 0.5,
                            minHeight: 48,
                            '& .MuiTabs-indicator': {
                                display: 'none',
                            },
                        }}
                    >
                        {tabs.map((tab, index) => (
                            <Tab
                                key={index}
                                label={tab}
                                sx={{
                                    borderRadius: 2,
                                    textTransform: 'none',
                                    fontWeight: 600,
                                    minHeight: 40,
                                    bgcolor: selectedTab === index ? '#FF5722' : 'transparent',
                                    color: selectedTab === index ? 'white !important' : 'text.secondary',
                                    transition: 'all 0.3s',
                                }}
                            />
                        ))}
                    </Tabs>
                </Box>
            </Paper>

            {/* Orders List */}
            <Container maxWidth="md" sx={{ pt: 3, px: 2 }}>
                {orders.map((order) => (
                    <OrderCard key={order.id} order={order} />
                ))}

                {/* Empty State */}
                {orders.length === 0 && (
                    <Paper
                        sx={{
                            p: 6,
                            textAlign: 'center',
                            borderRadius: 3,
                            mt: 4,
                        }}
                    >
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                            No orders found
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                            Start ordering delicious meals from nearby kitchens
                        </Typography>
                        <Button
                            variant="contained"
                            onClick={() => navigate('/customer/browse')}
                            sx={{
                                bgcolor: '#FF5722',
                                color: 'white',
                                fontWeight: 'bold',
                                borderRadius: 2,
                                textTransform: 'none',
                                px: 4,
                                '&:hover': {
                                    bgcolor: '#E64A19',
                                },
                            }}
                        >
                            Browse Kitchens
                        </Button>
                    </Paper>
                )}
            </Container>
        </Box>
    );
};

export default OrderHistory;
