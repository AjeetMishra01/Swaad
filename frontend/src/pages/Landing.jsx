import React from 'react';
import { Container, Typography, Button, Box, Grid, Paper, InputBase, IconButton } from '@mui/material';
import ParticlesComponent from '../components/ui/Particles';
import { useNavigate } from 'react-router-dom';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import SearchIcon from '@mui/icons-material/Search';
import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';

const Landing = () => {
    const navigate = useNavigate();

    const features = [
        {
            title: 'Daily Tiffins',
            subtitle: 'Subscribe & Save',
            desc: 'Homemade meals delivered daily to your doorstep.',
            discount: 'UPTO 20% OFF',
            image: 'https://cdn-icons-png.flaticon.com/512/2819/2819194.png', // Placeholder icon
            role: 'customer',
            action: 'Explore Tiffins'
        },
        {
            title: 'Book Your Meal',
            subtitle: 'Taste & Decide',
            desc: 'Order a single meal to experience the taste.',
            discount: 'FLAT ₹50 OFF',
            image: 'https://cdn-icons-png.flaticon.com/512/1046/1046784.png', // Placeholder icon
            role: 'customer',
            action: 'Order Now'
        },
        {
            title: 'Join as Maker',
            subtitle: 'Cook & Earn',
            desc: 'Turn your kitchen into a source of income.',
            discount: 'ZERO COMMISSION',
            image: 'https://cdn-icons-png.flaticon.com/512/1830/1830839.png', // Placeholder icon
            role: 'maker',
            action: 'Start Cooking'
        }
    ];

    return (
        <Box sx={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
            <ParticlesComponent
                particleCount={200}
                particleSpread={23}
                speed={0.42}
                particleColors={["#e10909", "#f00a0a", "#ff1414", "#c41212"]}
                moveParticlesOnHover={true}
                particleHoverFactor={1}
                alphaParticles={false}
                particleBaseSize={350}
                sizeRandomness={1}
                cameraDistance={20}
                disableRotation={false}
                className="absolute inset-0 z-0"
            />

            {/* Main Content */}
            <Container maxWidth="lg" sx={{ mt: 8, mb: 12, position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                {/* Hero Section */}
                <Box sx={{ textAlign: 'center', mb: 8, maxWidth: '800px' }}>
                    <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 800, letterSpacing: '-0.5px', color: '#2b1d1d' }}>
                        Order homemade tiffins & <br /> discover best local chefs.
                    </Typography>
                    <Typography variant="h5" color="textSecondary" paragraph sx={{ mb: 5, fontWeight: 500 }}>
                        Authentic flavors, just like home. Swaad it!
                    </Typography>

                    {/* Composite Search Bar */}
                    <Paper
                        elevation={4}
                        sx={{
                            p: '2px 4px',
                            display: 'flex',
                            alignItems: 'center',
                            width: '100%',
                            maxWidth: '750px',
                            margin: '0 auto',
                            borderRadius: '16px',
                            height: '60px'
                        }}
                    >
                        {/* Location Mock */}
                        <Box sx={{ display: 'flex', alignItems: 'center', px: 2, borderRight: '1px solid #e0e0e0', height: '100%', cursor: 'pointer' }}>
                            <LocationOnIcon color="error" />
                            <Typography variant="body1" sx={{ ml: 1, fontWeight: 600, color: '#555' }}>
                                New Delhi
                            </Typography>
                            <KeyboardArrowDownIcon color="action" />
                        </Box>

                        <InputBase
                            sx={{ ml: 3, flex: 1, fontSize: '1.1rem' }}
                            placeholder="Search for 'Aloo Paratha' or 'Tiffin Service'"
                            inputProps={{ 'aria-label': 'search google maps' }}
                        />
                        <IconButton type="button" sx={{ p: '10px', mr: 1 }} aria-label="search">
                            <SearchIcon color="primary" sx={{ fontSize: 30 }} />
                        </IconButton>
                    </Paper>
                </Box>

                {/* Feature Cards Section */}
                <Grid container spacing={3} justifyContent="center" sx={{ width: '100%' }}>
                    {features.map((item, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                            <Paper
                                elevation={6}
                                sx={{
                                    p: 3,
                                    height: '240px', // Fixed smaller height
                                    borderRadius: '24px',
                                    overflow: 'hidden',
                                    transition: 'transform 0.3s ease-in-out',
                                    cursor: 'pointer',
                                    '&:hover': {
                                        transform: 'translateY(-5px)',
                                        boxShadow: 20
                                    },
                                    position: 'relative',
                                    display: 'flex',
                                    justifyContent: 'space-between'
                                }}
                                onClick={() => navigate('/login')}
                            >
                                <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', zIndex: 2, width: '60%' }}>
                                    <Box>
                                        <Typography variant="h5" sx={{ fontWeight: 900, color: '#333', lineHeight: 1.1, mb: 0.5 }}>
                                            {item.title.toUpperCase()}
                                        </Typography>
                                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#888', mb: 2, textTransform: 'uppercase', fontSize: '0.75rem' }}>
                                            {item.subtitle}
                                        </Typography>

                                        <Box sx={{
                                            display: 'inline-block',
                                            bgcolor: index === 2 ? '#e8f5e9' : '#ffebee',
                                            color: index === 2 ? '#2e7d32' : '#d32f2f',
                                            px: 1,
                                            py: 0.5,
                                            borderRadius: '4px',
                                            fontSize: '0.7rem',
                                            fontWeight: 800
                                        }}>
                                            {item.discount}
                                        </Box>
                                    </Box>

                                    <IconButton
                                        sx={{
                                            bgcolor: index === 2 ? '#2e7d32' : '#f00a0a',
                                            color: 'white',
                                            width: 40,
                                            height: 40,
                                            '&:hover': { bgcolor: index === 2 ? '#1b5e20' : '#c41212' }
                                        }}
                                    >
                                        <ArrowCircleRightIcon />
                                    </IconButton>
                                </Box>

                                <Box
                                    component="img"
                                    src={item.image}
                                    alt={item.title}
                                    sx={{
                                        position: 'absolute',
                                        right: -20,
                                        bottom: -20,
                                        width: '160px',
                                        height: '160px',
                                        objectFit: 'contain',
                                        transform: 'rotate(-10deg)',
                                        opacity: 0.9
                                    }}
                                />
                            </Paper>
                        </Grid>
                    ))}
                </Grid>

            </Container>
        </Box>
    );
};

export default Landing;
