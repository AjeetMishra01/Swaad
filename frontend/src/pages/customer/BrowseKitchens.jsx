import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    TextField,
    InputAdornment,
    Card,
    CardMedia,
    CardContent,
    Button,
    Chip,
    IconButton,
    Grid,
    AppBar,
    Toolbar,
    BottomNavigation,
    BottomNavigationAction,
    Paper,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PersonIcon from '@mui/icons-material/Person';
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import SubscriptionsIcon from '@mui/icons-material/Subscriptions';
import StarIcon from '@mui/icons-material/Star';
import { useNavigate } from 'react-router-dom';

const BrowseKitchens = () => {
    const navigate = useNavigate();
    const [location, setLocation] = useState('New Delhi');
    const [bottomNavValue, setBottomNavValue] = useState(0);

    const kitchens = [
        {
            id: 1,
            name: "Mom's Kitchen",
            rating: 4.5,
            reviews: 120,
            location: 'Sector 4, Rohini',
            image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&auto=format&fit=crop',
            mealTypes: ['Lunch', 'Dinner'],
            cuisine: 'North Indian Thali, Rajma Chawal',
            price: 2500,
        },
        {
            id: 2,
            name: "Simmy Kitchen",
            rating: 4.5,
            reviews: 90,
            location: 'Sector 4, Rohini',
            image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&auto=format&fit=crop',
            mealTypes: ['Lunch', 'Dinner'],
            cuisine: 'North Indian Thali, Rajma Chawal',
            price: 2500,
        },
        {
            id: 3,
            name: "Spice & Spoon",
            rating: 4.8,
            reviews: 150,
            location: 'Sector 7, Dwarka',
            image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&auto=format&fit=crop',
            mealTypes: ['Lunch', 'Dinner'],
            cuisine: 'Authentic Home-style Meals',
            price: 2800,
        },
        {
            id: 4,
            name: "Healthy Bites Home",
            rating: 4.6,
            reviews: 85,
            location: 'Sector 12, Noida',
            image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&auto=format&fit=crop',
            mealTypes: ['Lunch'],
            cuisine: 'Vegetarian Tiffin Service',
            price: 2200,
        },
    ];

    const KitchenCard = ({ kitchen }) => (
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 3,
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                },
            }}
        >
            <CardMedia
                component="img"
                height="180"
                image={kitchen.image}
                alt={kitchen.name}
                sx={{ objectFit: 'cover' }}
            />
            <CardContent sx={{ flexGrow: 1, p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                    <Typography variant="h6" fontWeight="bold" sx={{ fontSize: '1rem' }}>
                        {kitchen.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <StarIcon sx={{ fontSize: 16, color: '#FFB800' }} />
                        <Typography variant="body2" fontWeight="bold">
                            {kitchen.rating}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            ({kitchen.reviews})
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                    <LocationOnIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                    <Typography variant="caption" color="text.secondary">
                        {kitchen.location}
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 0.5, mb: 1, flexWrap: 'wrap' }}>
                    {kitchen.mealTypes.map((type) => (
                        <Chip
                            key={type}
                            label={type}
                            size="small"
                            sx={{
                                bgcolor: '#FFF3E0',
                                color: '#FF5722',
                                fontWeight: 600,
                                fontSize: '0.7rem',
                                height: 22,
                            }}
                        />
                    ))}
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, fontSize: '0.875rem' }}>
                    {kitchen.cuisine}
                </Typography>

                <Typography variant="h6" fontWeight="bold" color="primary" sx={{ mb: 1.5, fontSize: '1rem' }}>
                    ₹{kitchen.price}/mo <Typography component="span" variant="caption" color="text.secondary">starting</Typography>
                </Typography>

                <Button
                    fullWidth
                    variant="contained"
                    onClick={() => navigate(`/customer/kitchen/${kitchen.id}`)}
                    sx={{
                        bgcolor: '#FF5722',
                        color: 'white',
                        fontWeight: 'bold',
                        borderRadius: 2,
                        textTransform: 'none',
                        '&:hover': {
                            bgcolor: '#E64A19',
                        },
                    }}
                >
                    View Menu
                </Button>
            </CardContent>
        </Card>
    );

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#F5F5F5', pb: { xs: 8, md: 0 } }}>
            {/* Header */}
            <AppBar
                position="sticky"
                sx={{
                    bgcolor: '#FF5722',
                    boxShadow: 'none',
                }}
            >
                <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
                    <Typography variant="h5" fontWeight="bold" color="white">
                        Swaad
                    </Typography>
                    <IconButton sx={{ color: 'white' }}>
                        <PersonIcon />
                    </IconButton>
                </Toolbar>

                {/* Search Bar */}
                <Box sx={{ px: 2, pb: 2 }}>
                    <TextField
                        fullWidth
                        placeholder="Search for 'Aloo Paratha' or 'Tiffin Service'"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LocationOnIcon sx={{ color: '#FF5722' }} />
                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            bgcolor: 'white',
                            borderRadius: 3,
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 3,
                                '& fieldset': {
                                    border: 'none',
                                },
                            },
                        }}
                    />
                </Box>
            </AppBar>

            {/* Content */}
            <Container maxWidth="lg" sx={{ pt: 3, px: { xs: 2, md: 3 } }}>
                <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
                    Nearby Kitchens
                </Typography>

                <Grid container spacing={2}>
                    {kitchens.map((kitchen) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={kitchen.id}>
                            <KitchenCard kitchen={kitchen} />
                        </Grid>
                    ))}
                </Grid>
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

export default BrowseKitchens;
