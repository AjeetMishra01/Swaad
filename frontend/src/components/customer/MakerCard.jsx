import React from 'react';
import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Box,
    Rating,
    Button,
    Chip,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const MakerCard = ({ maker, onSubscribe }) => {
    return (
        <Card
            sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                borderRadius: 3,
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                transition: 'all 0.25s ease',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.14)',
                },
                overflow: 'hidden',
            }}
        >
            <CardMedia
                component="img"
                height="180"
                image={maker.image || 'https://via.placeholder.com/300x200?text=Kitchen'}
                alt={maker.kitchenName}
                sx={{ objectFit: 'cover' }}
            />

            <CardContent sx={{ flexGrow: 1, p: { xs: 1.5, sm: 2 } }}>
                {/* Name + Rating */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        sx={{ fontSize: { xs: '0.95rem', sm: '1.1rem' }, lineHeight: 1.3 }}
                    >
                        {maker.kitchenName}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3, flexShrink: 0, ml: 1 }}>
                        <Rating value={maker.rating} readOnly size="small" precision={0.5} />
                        <Typography variant="caption" color="text.secondary">
                            ({maker.ratingCount})
                        </Typography>
                    </Box>
                </Box>

                {/* Location */}
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ display: 'flex', alignItems: 'center', mb: 1, fontSize: '0.8rem' }}
                >
                    <LocationOnIcon fontSize="small" sx={{ mr: 0.3, fontSize: '1rem' }} />
                    {maker.address}
                </Typography>

                {/* Meal Chips */}
                <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1 }}>
                    {maker.meals.includes('Breakfast') && (
                        <Chip label="Breakfast" size="small" color="warning" variant="outlined" sx={{ fontSize: '0.7rem', height: 22 }} />
                    )}
                    {maker.meals.includes('Lunch') && (
                        <Chip label="Lunch" size="small" color="primary" variant="outlined" sx={{ fontSize: '0.7rem', height: 22 }} />
                    )}
                    {maker.meals.includes('Dinner') && (
                        <Chip label="Dinner" size="small" color="success" variant="outlined" sx={{ fontSize: '0.7rem', height: 22 }} />
                    )}
                </Box>

                {/* Specialty */}
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        mb: 1,
                        fontSize: '0.8rem',
                        overflow: 'hidden',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                    }}
                >
                    {maker.specialty}
                </Typography>

                {/* Price */}
                <Typography variant="h6" color="primary" fontWeight="bold" sx={{ fontSize: { xs: '1rem', sm: '1.1rem' } }}>
                    ₹{maker.monthlyPrice}
                    <Typography component="span" variant="caption" color="text.secondary">
                        /mo
                    </Typography>
                </Typography>
            </CardContent>

            <Box sx={{ p: { xs: 1.5, sm: 2 }, pt: 0 }}>
                <Button
                    variant="contained"
                    fullWidth
                    onClick={() => onSubscribe(maker.id)}
                    sx={{
                        bgcolor: '#FF5722',
                        '&:hover': { bgcolor: '#E64A19' },
                        borderRadius: 2,
                        textTransform: 'none',
                        fontWeight: 600,
                        fontSize: { xs: '0.8rem', sm: '0.875rem' },
                    }}
                >
                    View & Subscribe
                </Button>
            </Box>
        </Card>
    );
};

export default MakerCard;
