import React from 'react';
import { Container, Typography, Button, Box, Paper, Stack } from '@mui/material';
import ParticlesComponent from '../../components/ui/Particles';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const { dummyLogin, user } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (role) => {
        dummyLogin(role);
        navigate(`/${role}/dashboard`);
    };

    if (user) {
        return (
            <Container maxWidth="sm" sx={{ mt: 8, textAlign: 'center' }}>
                <Typography variant="h5">You are already logged in as {user.name}</Typography>
                <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate(`/${user.role}/dashboard`)}>
                    Go to Dashboard
                </Button>
            </Container>
        );
    }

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
            <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1, pt: 8 }}>
                <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
                    <Typography variant="h4" gutterBottom>Login to Swaad</Typography>
                    <Typography variant="body1" color="textSecondary" paragraph>
                        Select a role to simulate login (Demo Mode)
                    </Typography>

                    <Stack spacing={2} sx={{ mt: 4 }}>
                        <Button variant="contained" color="primary" size="large" onClick={() => handleLogin('customer')}>
                            Login as Customer
                        </Button>
                        <Button variant="contained" color="secondary" size="large" onClick={() => handleLogin('maker')}>
                            Login as Food Maker
                        </Button>
                        <Button variant="contained" color="info" size="large" onClick={() => handleLogin('delivery')}>
                            Login as Delivery Partner
                        </Button>
                    </Stack>
                    <Box sx={{ mt: 3 }}>
                        <Typography variant="body2" color="textSecondary">
                            Don't have an account?
                            <Button color="primary" onClick={() => navigate('/signup')} sx={{ fontWeight: 600 }}>
                                Sign Up
                            </Button>
                        </Typography>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default Login;
