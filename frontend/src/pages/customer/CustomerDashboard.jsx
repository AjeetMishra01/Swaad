import React, { useState, useEffect } from 'react';
import {
    Box,
    Container,
    Typography,
    TextField,
    InputAdornment,
    Grid,
    Card,
    CardContent,
    Paper,
    Button,
    Avatar,
    IconButton,
    Tabs,
    Tab,
    Badge,
    BottomNavigation,
    BottomNavigationAction,
    CircularProgress,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import FavoriteIcon from '@mui/icons-material/Favorite';
import HistoryIcon from '@mui/icons-material/History';
import HomeIcon from '@mui/icons-material/Home';
import PersonIcon from '@mui/icons-material/Person';
import MakerCard from '../../components/customer/MakerCard';
import { useNavigate } from 'react-router-dom';

const CustomerDashboard = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(0);
    const [bottomNav, setBottomNav] = useState(0);

    const [ordersCount, setOrdersCount] = useState(0);
    const [subscriptionsCount, setSubscriptionsCount] = useState(0);
    const [loadingStats, setLoadingStats] = useState(true);
    const [kitchens, setKitchens] = useState([]);

    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                const token = localStorage.getItem('swaad_token');
                const headers = {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                };

                const [ordersRes, subsRes] = await Promise.all([
                    fetch('http://localhost:5000/api/orders/my', { headers }),
                    fetch('http://localhost:5000/api/subscriptions/my', { headers })
                ]);

                if (ordersRes.ok) {
                    const data = await ordersRes.json();
                    setOrdersCount(data.total || 0);
                }
                
                if (subsRes.ok) {
                    const data = await subsRes.json();
                    setSubscriptionsCount(data.count || 0);
                }
            } catch (error) {
                console.error("Failed to fetch dashboard stats", error);
            } finally {
                setLoadingStats(false);
            }
        };

        const fetchKitchens = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/kitchens');
                if (res.ok) {
                    const data = await res.json();
                    setKitchens(data.kitchens || []);
                }
            } catch (err) {
                console.error('Failed to fetch kitchens', err);
            }
        };

        fetchDashboardStats();
        fetchKitchens();
    }, []);

    const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Veg Only'];

    const mappedKitchens = kitchens.map(k => ({
        id: k._id,
        kitchenName: k.name,
        rating: k.rating || 0,
        ratingCount: k.totalReviews || 0,
        address: `${k.area || ''}, ${k.city || ''}`,
        meals: k.mealTypes || [],
        specialty: (k.cuisineTypes || []).join(', ') || 'Home Cooked Food',
        monthlyPrice: k.startingPrice || 2000,
        image: k.image || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop',
        isVegOnly: k.isVegOnly
    }));

    const filteredMakers = mappedKitchens.filter((maker) => {
        const matchesSearch =
            maker.kitchenName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            maker.specialty.toLowerCase().includes(searchTerm.toLowerCase());
        
        if (selectedCategory === 0) return matchesSearch; // All
        
        const categoryName = categories[selectedCategory];
        if (categoryName === 'Veg Only') return matchesSearch && maker.isVegOnly;
        
        return matchesSearch && maker.meals.includes(categoryName);
    });

    const stats = [
        { label: 'Active Plans', value: subscriptionsCount.toString(), icon: <RestaurantIcon />, color: '#FF5722' },
        { label: 'Total Savings', value: 'N/A', icon: <LocalOfferIcon />, color: '#4CAF50' },
        { label: 'Orders', value: ordersCount.toString(), icon: <TrendingUpIcon />, color: '#2196F3' },
    ];

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#F5F5F5', pb: { xs: 8, sm: 4 } }}>
            {/* ── Hero Section ─────────────────────────────────────── */}
            <Box
                sx={{
                    background: 'linear-gradient(135deg, #FF5722 0%, #FF8A65 100%)',
                    color: 'white',
                    pt: { xs: 2, sm: 3 },
                    pb: { xs: 6, sm: 8 },
                    px: 2,
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* Decorative circles */}
                <Box sx={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.08)' }} />
                <Box sx={{ position: 'absolute', bottom: -60, left: -30, width: 220, height: 220, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.06)' }} />

                <Container maxWidth="lg">
                    {/* Location */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
                        <LocationOnIcon sx={{ fontSize: 16, opacity: 0.85 }} />
                        <Typography variant="caption" sx={{ opacity: 0.85 }}>Rohini, New Delhi</Typography>
                    </Box>

                    {/* Welcome */}
                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        gutterBottom
                        sx={{ fontSize: { xs: '1.6rem', sm: '2.125rem' } }}
                    >
                        Welcome Back! 👋
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9, mb: 2.5 }}>
                        Discover delicious home-cooked meals near you
                    </Typography>

                    {/* Search Bar */}
                    <TextField
                        fullWidth
                        placeholder="Search kitchens, dishes, cuisines…"
                        variant="outlined"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon color="action" />
                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            bgcolor: 'white',
                            borderRadius: 3,
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 3,
                                '& fieldset': { border: 'none' },
                            },
                        }}
                    />
                </Container>
            </Box>

            <Container maxWidth="lg" sx={{ mt: { xs: -4, sm: -5 }, position: 'relative', zIndex: 10 }}>
                {/* ── Stats Cards ───────────────────────────────────────────── */}
                <Grid container spacing={{ xs: 1.5, sm: 2 }} sx={{ mb: 3 }}>
                    {stats.map((stat, index) => (
                        <Grid item xs={4} key={index}>
                            <Card
                                sx={{
                                    borderRadius: 3,
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                    transition: 'transform 0.2s',
                                    '&:hover': { transform: 'translateY(-4px)' },
                                }}
                            >
                                <CardContent sx={{ p: { xs: 1.5, sm: 2 }, '&:last-child': { pb: { xs: 1.5, sm: 2 } } }}>
                                    <Avatar
                                        sx={{
                                            bgcolor: `${stat.color}15`,
                                            color: stat.color,
                                            width: { xs: 36, sm: 48 },
                                            height: { xs: 36, sm: 48 },
                                            mb: 1,
                                        }}
                                    >
                                        {stat.icon}
                                    </Avatar>
                                    <Typography variant="h5" fontWeight="bold" sx={{ fontSize: { xs: '1.2rem', sm: '1.5rem' } }}>
                                        {loadingStats ? <CircularProgress size={20} /> : stat.value}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.65rem', sm: '0.75rem' } }}>
                                        {stat.label}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {/* ── Quick Actions ─────────────────────────────────────────── */}
                <Paper
                    sx={{
                        p: { xs: 1.5, sm: 2 },
                        borderRadius: 3,
                        mb: 3,
                        display: 'flex',
                        gap: { xs: 1, sm: 2 },
                        flexWrap: 'wrap',
                        alignItems: 'center',
                    }}
                >
                    <Typography variant="body2" fontWeight="700" sx={{ width: { xs: '100%', sm: 'auto' }, color: 'text.secondary' }}>
                        Quick Actions
                    </Typography>
                    {[
                        { label: 'Browse', icon: <RestaurantIcon />, path: '/customer/browse' },
                        { label: 'Subscriptions', icon: <LocationOnIcon />, path: '/customer/subscriptions' },
                        { label: 'Customize', icon: <LocalOfferIcon />, path: '/customer/meals/customize' },
                        { label: 'History', icon: <HistoryIcon />, path: '/customer/history' },
                    ].map((action) => (
                        <Button
                            key={action.label}
                            variant="outlined"
                            startIcon={action.icon}
                            onClick={() => navigate(action.path)}
                            size="small"
                            sx={{
                                borderRadius: 2,
                                borderColor: '#FF5722',
                                color: '#FF5722',
                                fontSize: { xs: '0.75rem', sm: '0.875rem' },
                                '&:hover': { bgcolor: '#FFF3E0', borderColor: '#FF5722' },
                            }}
                        >
                            {action.label}
                        </Button>
                    ))}
                </Paper>

                {/* ── Category Tabs ─────────────────────────────────────────── */}
                <Box sx={{ mb: 3 }}>
                    <Tabs
                        value={selectedCategory}
                        onChange={(e, newValue) => setSelectedCategory(newValue)}
                        variant="scrollable"
                        scrollButtons="auto"
                        sx={{
                            bgcolor: 'white',
                            borderRadius: 3,
                            p: 0.5,
                            '& .MuiTab-root': {
                                borderRadius: 2,
                                textTransform: 'none',
                                fontWeight: 600,
                                minHeight: 40,
                                fontSize: { xs: '0.8rem', sm: '0.875rem' },
                            },
                            '& .Mui-selected': { bgcolor: '#FF5722', color: 'white !important' },
                            '& .MuiTabs-indicator': { display: 'none' },
                        }}
                    >
                        {categories.map((cat, i) => (
                            <Tab key={i} label={cat} />
                        ))}
                    </Tabs>
                </Box>

                {/* ── Section Header ────────────────────────────────────────── */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6" fontWeight="bold">
                        {selectedCategory === 0 ? 'All Kitchens' : `${categories[selectedCategory]} Options`}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {filteredMakers.length} found
                    </Typography>
                </Box>

                {/* ── Kitchen Cards ─────────────────────────────────────────── */}
                <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ pb: 4 }}>
                    {filteredMakers.map((maker) => (
                        <Grid item key={maker.id} xs={12} sm={6} md={4} lg={3}>
                            <MakerCard
                                maker={maker}
                                onSubscribe={(id) => navigate(`/customer/kitchen/${id}`)}
                            />
                        </Grid>
                    ))}
                </Grid>

                {filteredMakers.length === 0 && (
                    <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 3, mb: 4 }}>
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                            No kitchens found
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Try adjusting your search or category filter
                        </Typography>
                    </Paper>
                )}
            </Container>

            {/* ── Mobile Bottom Navigation ──────────────────────────────── */}
            <Paper
                sx={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    display: { xs: 'block', sm: 'none' },
                    zIndex: 1000,
                    boxShadow: '0 -2px 12px rgba(0,0,0,0.12)',
                }}
            >
                <BottomNavigation
                    value={bottomNav}
                    onChange={(e, newValue) => {
                        setBottomNav(newValue);
                        const paths = [
                            '/customer/dashboard',
                            '/customer/browse',
                            '/customer/subscriptions',
                            '/customer/saved',
                            '/customer/profile',
                        ];
                        navigate(paths[newValue]);
                    }}
                    sx={{
                        '& .Mui-selected': { color: '#FF5722' },
                        '& .MuiBottomNavigationAction-root': { minWidth: 0 },
                    }}
                >
                    <BottomNavigationAction label="Home" icon={<HomeIcon />} />
                    <BottomNavigationAction label="Browse" icon={<RestaurantIcon />} />
                    <BottomNavigationAction label="Plans" icon={<LocalOfferIcon />} />
                    <BottomNavigationAction label="Saved" icon={<FavoriteIcon />} />
                    <BottomNavigationAction label="Profile" icon={<PersonIcon />} />
                </BottomNavigation>
            </Paper>
        </Box>
    );
};

export default CustomerDashboard;
