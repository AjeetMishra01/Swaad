import React, { useState } from 'react';
import {
    Dialog,
    DialogContent,
    Box,
    Typography,
    Button,
    IconButton,
    Radio,
    RadioGroup,
    FormControlLabel,
    Chip,
    Slide,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const MenuSelectionModal = ({ open, onClose, mealType }) => {
    const [selectedDish, setSelectedDish] = useState('paneer-masala');

    const dailySpecials = [
        {
            id: 'paneer-masala',
            name: 'Paneer Butter Masala & Naan',
            calories: 450,
            tags: ['Vegetarian', 'Spicy'],
            image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=150&auto=format&fit=crop',
        },
    ];

    const standardOptions = [
        {
            id: 'chole-bhature',
            name: 'Chole Bhature',
            calories: 500,
            tags: ['Vegetarian'],
            image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=150&auto=format&fit=crop',
        },
        {
            id: 'aloo-paratha',
            name: 'Aloo Paratha & Curd',
            calories: 350,
            tags: ['Vegetarian'],
            image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=150&auto=format&fit=crop',
        },
    ];

    const DishOption = ({ dish }) => (
        <FormControlLabel
            value={dish.id}
            control={<Radio sx={{ '&.Mui-checked': { color: '#FF5722' } }} />}
            label={
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', width: '100%', py: 1 }}>
                    <Box
                        component="img"
                        src={dish.image}
                        alt={dish.name}
                        sx={{
                            width: 70,
                            height: 70,
                            borderRadius: 2,
                            objectFit: 'cover',
                        }}
                    />
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="body1" fontWeight="bold">
                            {dish.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {dish.calories} cal
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5, flexWrap: 'wrap' }}>
                            {dish.tags.map((tag) => (
                                <Chip
                                    key={tag}
                                    label={tag}
                                    size="small"
                                    sx={{
                                        bgcolor: '#FFF3E0',
                                        color: '#FF5722',
                                        fontWeight: 600,
                                        fontSize: '0.65rem',
                                        height: 20,
                                    }}
                                />
                            ))}
                        </Box>
                    </Box>
                </Box>
            }
            sx={{
                m: 0,
                width: '100%',
                border: '1px solid',
                borderColor: selectedDish === dish.id ? '#FF5722' : '#E0E0E0',
                borderRadius: 2,
                p: 1.5,
                mb: 1.5,
                bgcolor: selectedDish === dish.id ? '#FFF3E0' : 'white',
                transition: 'all 0.2s',
                '&:hover': {
                    borderColor: '#FF5722',
                    bgcolor: '#FFF8F5',
                },
            }}
        />
    );

    return (
        <Dialog
            open={open}
            onClose={onClose}
            TransitionComponent={Transition}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: { xs: '24px 24px 0 0', md: 3 },
                    position: { xs: 'fixed', md: 'relative' },
                    bottom: { xs: 0, md: 'auto' },
                    m: { xs: 0, md: 2 },
                    maxHeight: { xs: '85vh', md: '90vh' },
                },
            }}
        >
            <DialogContent sx={{ p: 0 }}>
                {/* Header */}
                <Box
                    sx={{
                        p: 2,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderBottom: '1px solid #E0E0E0',
                    }}
                >
                    <Typography variant="h6" fontWeight="bold">
                        Menu Selection
                    </Typography>
                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Box>

                {/* Content */}
                <Box sx={{ p: 3, maxHeight: 'calc(85vh - 180px)', overflowY: 'auto' }}>
                    <RadioGroup value={selectedDish} onChange={(e) => setSelectedDish(e.target.value)}>
                        {/* Daily Specials */}
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                            Daily Specials
                        </Typography>
                        {dailySpecials.map((dish) => (
                            <DishOption key={dish.id} dish={dish} />
                        ))}

                        {/* Standard Options */}
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2, mt: 3 }}>
                            Standard Options
                        </Typography>
                        {standardOptions.map((dish) => (
                            <DishOption key={dish.id} dish={dish} />
                        ))}
                    </RadioGroup>
                </Box>

                {/* Footer */}
                <Box
                    sx={{
                        p: 2,
                        borderTop: '1px solid #E0E0E0',
                        bgcolor: 'white',
                    }}
                >
                    <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        onClick={onClose}
                        sx={{
                            bgcolor: '#FF5722',
                            color: 'white',
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            py: 1.5,
                            borderRadius: 2,
                            textTransform: 'none',
                            '&:hover': {
                                bgcolor: '#E64A19',
                            },
                        }}
                    >
                        Confirm Dish
                    </Button>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default MenuSelectionModal;
