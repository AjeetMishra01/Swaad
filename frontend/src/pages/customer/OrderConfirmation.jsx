import React from 'react';
import {
    Box,
    Container,
    Typography,
    Button,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    Avatar,
    Divider,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { useNavigate, useLocation } from 'react-router-dom';

const OrderConfirmation = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Get order details from navigation state or use dummy data
    const orderDetails = location.state || {
        kitchenName: "Mama's Kitchen",
        planType: 'Monthly Lunch Plan',
        startDate: 'October 26, 2024',
        totalPaid: 220.00,
        paymentMethod: 'Credit Card',
        weeklySchedule: {
            Mon: 'Veg Thali + Side',
            Tue: 'Chicken Curry + Rice',
            Wed: 'Rajma Chawal',
            Thu: 'Dal Makhani + Roti',
            Fri: 'Fish Fry + Pulao',
            Sat: 'Special Brunch',
            Sun: 'No Service',
        },
    };

    // Confetti effect using CSS
    const confettiColors = ['#FF5722', '#4CAF50', '#2196F3', '#FFC107', '#9C27B0', '#00BCD4'];

    return (
        <Box
            sx={{
                minHeight: '100vh',
                bgcolor: '#F5F5F5',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Confetti Animation */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '100%',
                    pointerEvents: 'none',
                    zIndex: 1,
                }}
            >
                {[...Array(30)].map((_, i) => (
                    <Box
                        key={i}
                        sx={{
                            position: 'absolute',
                            width: 10,
                            height: 10,
                            bgcolor: confettiColors[i % confettiColors.length],
                            top: `${Math.random() * 20}%`,
                            left: `${Math.random() * 100}%`,
                            opacity: 0.7,
                            animation: 'confetti-fall 3s linear infinite',
                            animationDelay: `${Math.random() * 2}s`,
                            '@keyframes confetti-fall': {
                                '0%': {
                                    transform: 'translateY(0) rotate(0deg)',
                                    opacity: 1,
                                },
                                '100%': {
                                    transform: 'translateY(100vh) rotate(360deg)',
                                    opacity: 0,
                                },
                            },
                        }}
                    />
                ))}
            </Box>

            <Container maxWidth="md" sx={{ pt: 4, pb: 6, position: 'relative', zIndex: 2 }}>
                {/* Success Icon */}
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <Avatar
                        sx={{
                            width: 100,
                            height: 100,
                            bgcolor: '#4CAF50',
                            margin: '0 auto',
                            mb: 2,
                        }}
                    >
                        <CheckCircleIcon sx={{ fontSize: 60, color: 'white' }} />
                    </Avatar>
                    <Typography variant="h3" fontWeight="bold" gutterBottom>
                        Subscription Confirmed!
                    </Typography>
                    <Typography variant="h6" color="text.secondary">
                        Your delicious home-cooked meals are on the way!
                    </Typography>
                </Box>

                {/* Order Details Card */}
                <Paper
                    sx={{
                        p: 3,
                        borderRadius: 3,
                        border: '3px solid #4CAF50',
                        bgcolor: '#F1F8F4',
                        mb: 3,
                    }}
                >
                    {/* Kitchen Name */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <RestaurantIcon sx={{ color: '#FF5722' }} />
                        <Typography variant="h5" fontWeight="bold">
                            {orderDetails.kitchenName}
                        </Typography>
                    </Box>

                    <Typography variant="body1" fontWeight="600" gutterBottom>
                        <strong>Plan:</strong> {orderDetails.planType}
                    </Typography>
                    <Typography variant="body1" fontWeight="600" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CalendarTodayIcon fontSize="small" />
                        <strong>Start Date:</strong> {orderDetails.startDate}
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    {/* Weekly Schedule */}
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        Weekly Schedule Breakdown
                    </Typography>
                    <TableContainer>
                        <Table size="small">
                            <TableBody>
                                {Object.entries(orderDetails.weeklySchedule).map(([day, meal]) => (
                                    <TableRow key={day}>
                                        <TableCell sx={{ fontWeight: 'bold', borderBottom: '1px solid #E0E0E0' }}>
                                            {day}:
                                        </TableCell>
                                        <TableCell sx={{ borderBottom: '1px solid #E0E0E0' }}>
                                            {meal}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <Divider sx={{ my: 2 }} />

                    {/* Payment Details */}
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        Payment Details
                    </Typography>
                    <Typography variant="h5" fontWeight="bold" color="primary">
                        Total Paid: ${orderDetails.totalPaid.toFixed(2)}{' '}
                        <Typography component="span" variant="body2" color="text.secondary">
                            (via {orderDetails.paymentMethod})
                        </Typography>
                    </Typography>
                </Paper>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        onClick={() => navigate('/customer/browse')}
                        sx={{
                            bgcolor: '#FF5722',
                            color: 'white',
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            py: 2,
                            borderRadius: 3,
                            textTransform: 'none',
                            '&:hover': {
                                bgcolor: '#E64A19',
                            },
                        }}
                    >
                        Back to Home
                    </Button>
                    <Button
                        fullWidth
                        variant="outlined"
                        size="large"
                        onClick={() => navigate('/customer/subscriptions')}
                        sx={{
                            color: '#FF5722',
                            borderColor: '#FF5722',
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            py: 1.5,
                            borderRadius: 3,
                            textTransform: 'none',
                            '&:hover': {
                                borderColor: '#E64A19',
                                bgcolor: '#FFF3E0',
                            },
                        }}
                    >
                        Manage My Subscription
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default OrderConfirmation;
