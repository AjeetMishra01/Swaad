import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Grid,
    IconButton,
    Paper,
    Chip,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useNavigate } from 'react-router-dom';
import MakerCard from '../../components/customer/MakerCard';

const SavedKitchens = () => {
    const navigate = useNavigate();

    const savedKitchens = [
        {
            id: 1,
            kitchenName: "Mom's Kitchen",
            rating: 4.5,
            ratingCount: 120,
            address: "Sector 4, Rohini",
            meals: ['Lunch', 'Dinner'],
            specialty: "North Indian Thali, Rajma Chawal",
            monthlyPrice: 2500,
            image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        },
        {
            id: 2,
            kitchenName: "Healthy Bites",
            rating: 4.8,
            ratingCount: 85,
            address: "Pitampura",
            meals: ['Breakfast', 'Lunch'],
            specialty: "Low Oil, Keto Friendly, Salads",
            monthlyPrice: 3500,
            image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        },
        {
            id: 3,
            kitchenName: "South Taste",
            rating: 4.6,
            ratingCount: 95,
            address: "Mayur Vihar",
            meals: ['Breakfast', 'Dinner'],
            specialty: "Idli, Dosa, Uttapam",
            monthlyPrice: 2200,
            image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        },
    ];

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
                <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/customer/dashboard')}>
                        <ArrowBackIcon />
                    </IconButton>
                    <FavoriteIcon sx={{ color: '#FF5722' }} />
                    <Typography variant="h6" fontWeight="bold">
                        Saved Kitchens
                    </Typography>
                </Box>
            </Paper>

            <Container maxWidth="lg" sx={{ pt: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h5" fontWeight="bold">
                        Your Favorites
                    </Typography>
                    <Chip
                        label={`${savedKitchens.length} kitchens`}
                        sx={{
                            bgcolor: '#FFF3E0',
                            color: '#FF5722',
                            fontWeight: 600,
                        }}
                    />
                </Box>

                {savedKitchens.length > 0 ? (
                    <Grid container spacing={3}>
                        {savedKitchens.map((kitchen) => (
                            <Grid item key={kitchen.id} xs={12} sm={6} md={4} lg={3}>
                                <MakerCard
                                    maker={kitchen}
                                    onSubscribe={(id) => navigate(`/customer/kitchen/${id}`)}
                                />
                            </Grid>
                        ))}
                    </Grid>
                ) : (
                    <Paper
                        sx={{
                            p: 6,
                            textAlign: 'center',
                            borderRadius: 3,
                        }}
                    >
                        <FavoriteIcon sx={{ fontSize: 64, color: '#E0E0E0', mb: 2 }} />
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                            No saved kitchens yet
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Start exploring and save your favorite kitchens!
                        </Typography>
                    </Paper>
                )}
            </Container>
        </Box>
    );
};

export default SavedKitchens;
