import React, { useState } from 'react';
import { Container, Typography, Button, Box, Paper, Stack, TextField, MenuItem } from '@mui/material';
import ParticlesComponent from '../../components/ui/Particles';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Signup = () => {
    const navigate = useNavigate();
    const { login } = useAuth(); 
    const [role, setRole] = useState('customer');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password, role }),
            });
            
            const data = await response.json();
            console.log('Signup response:', data);

            if (response.ok && data.success) {
                alert('Signup successful');
                login(data.user, data.token);
                navigate(`/${role}/dashboard`);
            } else {
                alert(data.message || 'Signup failed');
            }
        } catch (error) {
            console.error('Signup error:', error);
            alert('An error occurred during signup');
        }
    };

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
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>Join Swaad</Typography>
                    <Typography variant="body1" color="textSecondary" paragraph>
                        Create an account to start your journey.
                    </Typography>

                    <form onSubmit={handleSignup}>
                        <Stack spacing={2} sx={{ mt: 2 }}>
                            <TextField label="Full Name" variant="outlined" fullWidth required value={name} onChange={(e) => setName(e.target.value)} />
                            <TextField label="Email Address" type="email" variant="outlined" fullWidth required value={email} onChange={(e) => setEmail(e.target.value)} />
                            <TextField label="Password" type="password" variant="outlined" fullWidth required value={password} onChange={(e) => setPassword(e.target.value)} />

                            <TextField
                                select
                                label="I want to"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                fullWidth
                            >
                                <MenuItem value="customer">Order Food (Customer)</MenuItem>
                                <MenuItem value="maker">Cook Food (Maker)</MenuItem>
                                <MenuItem value="delivery">Deliver Food (Partner)</MenuItem>
                            </TextField>

                            <Button type="submit" variant="contained" color="primary" size="large" sx={{ mt: 2, borderRadius: '8px', py: 1.5 }}>
                                Sign Up
                            </Button>
                        </Stack>
                    </form>

                    <Box sx={{ mt: 3 }}>
                        <Typography variant="body2" color="textSecondary">
                            Already have an account?
                            <Button color="primary" onClick={() => navigate('/login')} sx={{ fontWeight: 600 }}>
                                Login
                            </Button>
                        </Typography>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default Signup;
