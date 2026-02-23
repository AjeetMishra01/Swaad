import React from 'react';
import {
    Box,
    Container,
    Typography,
    Button,
    Card,
    CardContent,
    IconButton,
    List,
    ListItem,
    ListItemText,
    Paper,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import StarIcon from '@mui/icons-material/Star';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useNavigate, useParams } from 'react-router-dom';

const KitchenDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const kitchenData = {
        name: "Mom's Kitchen",
        rating: 4.8,
        reviews: 120,
        location: 'Sector 4, Rohini',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop',
        description: 'Authentic North Indian home-cooked meals, made with love and traditional recipes.',
    };

    const plans = [
        {
            id: 1,
            name: 'Weekly Plan',
            price: 800,
            period: 'week',
            features: [
                'Mon-Sat Lunch',
                '2 Rotis, Dal, Sabzi, Rice',
                'Rotational Menu',
            ],
        },
        {
            id: 2,
            name: 'Monthly Plan',
            price: 2800,
            period: 'month',
            features: [
                'Mon-Sat Lunch',
                '3 Rotis, Dal, Two Sabzis, Rice, Salad',
                'Dessert on Fridays',
            ],
        },
    ];

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#F5F5F5' }}>
            {/* Header */}
            <Paper
                sx={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 100,
                    borderRadius: 0,
                    boxShadow: 1,
                }}
            >
                <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/customer/browse')}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h6" fontWeight="bold">
                        Kitchen Details
                    </Typography>
                </Box>
            </Paper>

            {/* Hero Image */}
            <Box
                component="img"
                src={kitchenData.image}
                alt={kitchenData.name}
                sx={{
                    width: '100%',
                    height: { xs: 250, md: 400 },
                    objectFit: 'cover',
                }}
            />

            {/* Kitchen Info */}
            <Container maxWidth="md" sx={{ mt: -4, position: 'relative', zIndex: 10 }}>
                <Paper
                    sx={{
                        p: 3,
                        borderRadius: 3,
                        boxShadow: 3,
                    }}
                >
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        {kitchenData.name}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <StarIcon sx={{ color: '#FFB800', fontSize: 24 }} />
                            <Typography variant="h6" fontWeight="bold">
                                {kitchenData.rating}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                ({kitchenData.reviews})
                            </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <LocationOnIcon sx={{ color: 'text.secondary' }} />
                            <Typography variant="body1" color="text.secondary">
                                {kitchenData.location}
                            </Typography>
                        </Box>
                    </Box>

                    <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
                        {kitchenData.description}
                    </Typography>
                </Paper>

                {/* Subscription Plans */}
                <Box sx={{ mt: 4, mb: 4 }}>
                    <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
                        Subscription Plans
                    </Typography>

                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                            gap: 3,
                        }}
                    >
                        {plans.map((plan) => (
                            <Card
                                key={plan.id}
                                sx={{
                                    borderRadius: 3,
                                    border: '2px solid',
                                    borderColor: '#E0E0E0',
                                    boxShadow: 'none',
                                    transition: 'all 0.3s',
                                    '&:hover': {
                                        borderColor: '#FF5722',
                                        boxShadow: '0 4px 12px rgba(255, 87, 34, 0.2)',
                                    },
                                }}
                            >
                                <CardContent sx={{ p: 3 }}>
                                    <Typography variant="h5" fontWeight="bold" gutterBottom>
                                        {plan.name}
                                    </Typography>

                                    <Typography variant="h4" fontWeight="bold" color="primary" sx={{ mb: 2 }}>
                                        ₹{plan.price}
                                        <Typography component="span" variant="body1" color="text.secondary">
                                            /{plan.period}
                                        </Typography>
                                    </Typography>

                                    <List sx={{ p: 0 }}>
                                        {plan.features.map((feature, index) => (
                                            <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                                                <ListItemText
                                                    primary={`• ${feature}`}
                                                    primaryTypographyProps={{
                                                        variant: 'body2',
                                                        color: 'text.secondary',
                                                    }}
                                                />
                                            </ListItem>
                                        ))}
                                    </List>
                                </CardContent>
                            </Card>
                        ))}
                    </Box>
                </Box>

                <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    onClick={() => navigate('/customer/checkout', {
                        state: {
                            kitchenName: kitchenData.name,
                            kitchenId: id,
                        },
                    })}
                    sx={{
                        bgcolor: '#FF5722',
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        py: 2,
                        borderRadius: 3,
                        mb: 4,
                        textTransform: 'none',
                        boxShadow: '0 4px 12px rgba(255, 87, 34, 0.3)',
                        '&:hover': {
                            bgcolor: '#E64A19',
                        },
                    }}
                >
                    Subscribe Now
                </Button>
            </Container>
        </Box>
    );
};

export default KitchenDetails;
