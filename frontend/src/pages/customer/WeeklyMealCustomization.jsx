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
    Chip,
    BottomNavigation,
    BottomNavigationAction,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import HomeIcon from '@mui/icons-material/Home';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import ReceiptIcon from '@mui/icons-material/Receipt';
import PersonIcon from '@mui/icons-material/Person';
import { useNavigate } from 'react-router-dom';
import MenuSelectionModal from '../../components/customer/MenuSelectionModal';

const WeeklyMealCustomization = () => {
    const navigate = useNavigate();
    const [selectedDay, setSelectedDay] = useState(2); // Wednesday
    const [bottomNavValue, setBottomNavValue] = useState(1);
    const [menuModalOpen, setMenuModalOpen] = useState(false);
    const [selectedMealType, setSelectedMealType] = useState(null);

    const weekDays = [
        { day: 'Mon', date: 23 },
        { day: 'Tue', date: 24 },
        { day: 'Wed', date: 25 },
        { day: 'Thu', date: 26 },
        { day: 'Fri', date: 27 },
        { day: 'Sat', date: 28 },
        { day: 'Sun', date: 29 },
    ];

    const meals = {
        lunch: {
            name: 'Dal Tadka & Rice',
            chef: "Anjali's Kitchen",
            image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&auto=format&fit=crop',
        },
        dinner: {
            name: 'Paneer Butter Masala & Roti',
            chef: 'Spice Tales',
            image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&auto=format&fit=crop',
        },
    };

    const handleChangeMeal = (mealType) => {
        setSelectedMealType(mealType);
        setMenuModalOpen(true);
    };

    const MealCard = ({ mealType, meal }) => (
        <Card
            sx={{
                borderRadius: 3,
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                mb: 2,
            }}
        >
            <CardContent sx={{ p: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
                <Box
                    component="img"
                    src={meal.image}
                    alt={meal.name}
                    sx={{
                        width: 80,
                        height: 80,
                        borderRadius: 2,
                        objectFit: 'cover',
                    }}
                />
                <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" fontWeight="bold" sx={{ fontSize: '1rem', mb: 0.5 }}>
                        {meal.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Chef: {meal.chef}
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    onClick={() => handleChangeMeal(mealType)}
                    sx={{
                        bgcolor: '#FF5722',
                        color: 'white',
                        fontWeight: 'bold',
                        borderRadius: 2,
                        textTransform: 'none',
                        px: 3,
                        '&:hover': {
                            bgcolor: '#E64A19',
                        },
                    }}
                >
                    Change
                </Button>
            </CardContent>
        </Card>
    );

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#F5F5F5', pb: { xs: 8, md: 0 } }}>
            {/* Header */}
            <Paper
                sx={{
                    bgcolor: 'white',
                    borderRadius: 0,
                    boxShadow: 1,
                }}
            >
                <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/customer/subscriptions')}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h6" fontWeight="bold">
                        Weekly Meal Customization
                    </Typography>
                </Box>
            </Paper>

            <Container maxWidth="md" sx={{ pt: 3, px: { xs: 2, md: 3 } }}>
                {/* Week Day Selector */}
                <Box
                    sx={{
                        display: 'flex',
                        gap: 1,
                        overflowX: 'auto',
                        pb: 2,
                        mb: 3,
                        '&::-webkit-scrollbar': {
                            display: 'none',
                        },
                    }}
                >
                    {weekDays.map((day, index) => (
                        <Chip
                            key={index}
                            label={
                                <Box sx={{ textAlign: 'center', py: 0.5 }}>
                                    <Typography variant="caption" sx={{ display: 'block', fontSize: '0.75rem' }}>
                                        {day.day}
                                    </Typography>
                                    <Typography variant="h6" fontWeight="bold" sx={{ fontSize: '1.25rem' }}>
                                        {day.date}
                                    </Typography>
                                </Box>
                            }
                            onClick={() => setSelectedDay(index)}
                            sx={{
                                minWidth: 60,
                                height: 70,
                                borderRadius: '50%',
                                bgcolor: selectedDay === index ? '#FF5722' : 'white',
                                color: selectedDay === index ? 'white' : 'text.secondary',
                                border: selectedDay === index ? 'none' : '1px solid #E0E0E0',
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                '&:hover': {
                                    bgcolor: selectedDay === index ? '#E64A19' : '#F5F5F5',
                                },
                            }}
                        />
                    ))}
                </Box>

                {/* Lunch Section */}
                <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <AccessTimeIcon sx={{ color: '#FF5722' }} />
                        <Typography variant="h6" fontWeight="bold">
                            Lunch
                        </Typography>
                    </Box>
                    <MealCard mealType="lunch" meal={meals.lunch} />
                </Box>

                {/* Dinner Section */}
                <Box sx={{ mb: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <AccessTimeIcon sx={{ color: '#FF5722' }} />
                        <Typography variant="h6" fontWeight="bold">
                            Dinner
                        </Typography>
                    </Box>
                    <MealCard mealType="dinner" meal={meals.dinner} />
                </Box>

                {/* Save Button */}
                <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    sx={{
                        bgcolor: '#FF5722',
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        py: 2,
                        borderRadius: 3,
                        mb: 3,
                        textTransform: 'none',
                        boxShadow: '0 4px 12px rgba(255, 87, 34, 0.3)',
                        '&:hover': {
                            bgcolor: '#E64A19',
                        },
                    }}
                >
                    Save for the Week
                </Button>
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
                        if (newValue === 1) navigate('/customer/meals/customize');
                        if (newValue === 2) navigate('/customer/subscriptions');
                        if (newValue === 3) navigate('/customer/profile');
                    }}
                    showLabels
                >
                    <BottomNavigationAction label="Home" icon={<HomeIcon />} />
                    <BottomNavigationAction label="Meals" icon={<RestaurantIcon />} />
                    <BottomNavigationAction label="Orders" icon={<ReceiptIcon />} />
                    <BottomNavigationAction label="Profile" icon={<PersonIcon />} />
                </BottomNavigation>
            </Paper>

            {/* Menu Selection Modal */}
            <MenuSelectionModal
                open={menuModalOpen}
                onClose={() => setMenuModalOpen(false)}
                mealType={selectedMealType}
            />
        </Box>
    );
};

export default WeeklyMealCustomization;
