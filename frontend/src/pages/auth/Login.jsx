import React, { useState } from 'react';
import { Container, Typography, Button, Box, Paper, Stack, TextField } from '@mui/material';
import ParticlesComponent from '../../components/ui/Particles';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const { login, user } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });
            
            const data = await response.json();

            if (response.ok && data.success) {
                login(data.user, data.token);
                navigate(`/${data.user.role}/dashboard`);
            } else {
                alert(data.message || 'Login failed');
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('An error occurred during login');
        }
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
                <Paper elevation={3} sx={{ p: 4, textAlign: 'center', borderRadius: '16px' }}>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>Login to Swaad</Typography>
                    <Typography variant="body1" color="textSecondary" paragraph>
                        Enter your credentials to access your account
                    </Typography>

                    <form onSubmit={handleLogin}>
                        <Stack spacing={2} sx={{ mt: 4 }}>
                            <TextField 
                                label="Email Address" 
                                type="email" 
                                variant="outlined" 
                                fullWidth 
                                required 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                            />
                            <TextField 
                                label="Password" 
                                type="password" 
                                variant="outlined" 
                                fullWidth 
                                required 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                            />

                            <Button type="submit" variant="contained" color="primary" size="large" sx={{ mt: 2, borderRadius: '8px', py: 1.5 }}>
                                Login
                            </Button>
                        </Stack>
                    </form>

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
