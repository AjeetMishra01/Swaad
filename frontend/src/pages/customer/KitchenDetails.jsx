import React, { useState, useEffect } from 'react';
import {
    Box, Container, Typography, Button, Card, CardContent,
    IconButton, List, ListItem, ListItemText, Paper,
    CircularProgress, Chip, Divider, Grid
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import StarIcon from '@mui/icons-material/Star';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import { useNavigate, useParams } from 'react-router-dom';

const KitchenDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const [kitchen, setKitchen] = useState(null);
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            try {
                const kRes = await fetch(`http://localhost:5000/api/kitchens/${id}`);
                if (kRes.ok) {
                    const kData = await kRes.json();
                    setKitchen(kData.kitchen);
                }

                const mRes = await fetch(`http://localhost:5000/api/menu/kitchen/${id}`);
                if (mRes.ok) {
                    const mData = await mRes.json();
                    setMenuItems(mData.items || []);
                }
            } catch (error) {
                console.error('Error fetching kitchen details:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: '#F5F5F5' }}>
                <CircularProgress color="primary" />
            </Box>
        );
    }

    if (!kitchen) {
        return (
            <Box sx={{ textAlign: 'center', py: 10 }}>
                <Typography variant="h5">Kitchen not found</Typography>
                <Button onClick={() => navigate('/customer/browse')} sx={{ mt: 2 }} variant="outlined">Go Back</Button>
            </Box>
        );
    }

    // Default plans if none exist in the model properly structured yet
    const plans = kitchen.plans?.length > 0 ? kitchen.plans : [
        {
            id: 'weekly',
            name: 'Weekly Plan',
            price: kitchen.startingPrice > 0 ? kitchen.startingPrice * 7 : 800,
            period: 'week',
            features: [
                'Mon-Sat Meals',
                'Freshly Prepared',
                'Rotational Menu',
            ],
        },
        {
            id: 'monthly',
            name: 'Monthly Plan',
            price: kitchen.startingPrice > 0 ? kitchen.startingPrice * 26 : 2800,
            period: 'month',
            features: [
                'Mon-Sat Meals',
                'Include Special Weekend Items',
                'Free Sweet on Fridays',
            ],
        },
    ];

    // Group menu items by category
    const menuByCategory = menuItems.reduce((acc, item) => {
        if (!acc[item.category]) acc[item.category] = [];
        acc[item.category].push(item);
        return acc;
    }, {});

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#F5F5F5', pb: 8 }}>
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
                    <IconButton onClick={() => navigate('/customer/dashboard')}>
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
                src={kitchen.image || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop'}
                alt={kitchen.name}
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
                        {kitchen.name}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1, flexWrap: 'wrap' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <StarIcon sx={{ color: '#FFB800', fontSize: 24 }} />
                            <Typography variant="h6" fontWeight="bold">
                                {kitchen.rating || 0}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                ({kitchen.totalReviews || 0})
                            </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <LocationOnIcon sx={{ color: 'text.secondary' }} />
                            <Typography variant="body1" color="text.secondary">
                                {`${kitchen.area || ''}, ${kitchen.city || ''}`}
                            </Typography>
                        </Box>
                        
                        {(kitchen.cuisineTypes || []).map((cuisine) => (
                            <Chip key={cuisine} label={cuisine} size="small" />
                        ))}
                    </Box>

                    <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
                        {kitchen.description || 'Authentic home-cooked meals, made with love and traditional recipes.'}
                    </Typography>
                </Paper>

                {/* Today's Menu */}
                <Box sx={{ mt: 4 }}>
                    <Typography variant="h5" fontWeight="bold" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <RestaurantIcon color="primary" /> Available Menu Items
                    </Typography>
                    
                    {Object.keys(menuByCategory).length === 0 ? (
                        <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3 }}>
                            <Typography color="text.secondary">This kitchen hasn't added any menu items yet.</Typography>
                        </Paper>
                    ) : (
                        Object.keys(menuByCategory).map((category) => (
                            <Box key={category} sx={{ mb: 3 }}>
                                <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>{category}</Typography>
                                <Grid container spacing={2}>
                                    {menuByCategory[category].map((item) => (
                                        <Grid item xs={12} sm={6} key={item._id}>
                                            <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%', borderRadius: 2 }}>
                                                <CardContent>
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                        <Typography variant="subtitle1" fontWeight="bold">{item.name}</Typography>
                                                        <Typography variant="subtitle1" color="primary" fontWeight="bold">₹{item.price}</Typography>
                                                    </Box>
                                                    <Box sx={{ mt: 1, mb: 1 }}>
                                                        <Chip 
                                                            size="small" 
                                                            label={item.isVeg ? 'Veg' : 'Non-Veg'} 
                                                            color={item.isVeg ? "success" : "error"} 
                                                            variant="outlined" 
                                                        />
                                                    </Box>
                                                    {item.description && (
                                                        <Typography variant="body2" color="text.secondary" sx={{mb: 2}}>
                                                            {item.description}
                                                        </Typography>
                                                    )}
                                                    <Box sx={{ mt: 'auto', pt: 1 }}>
                                                        <Button 
                                                            variant="outlined" 
                                                            size="small" 
                                                            fullWidth
                                                            onClick={() => navigate('/customer/checkout', {
                                                                state: {
                                                                    intent: 'order',
                                                                    kitchenId: id,
                                                                    kitchenName: kitchen.name,
                                                                    selectedItem: item
                                                                }
                                                            })}
                                                        >
                                                            Order Now
                                                        </Button>
                                                    </Box>
                                                </CardContent>
                                            </Card>
                                        </Grid>
                                    ))}
                                </Grid>
                            </Box>
                        ))
                    )}
                </Box>

                <Divider sx={{ my: 4 }} />

                {/* Subscription Plans */}
                <Box sx={{ mb: 4 }}>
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
                            intent: 'subscription',
                            kitchenName: kitchen.name,
                            kitchenId: id,
                            plans: plans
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
