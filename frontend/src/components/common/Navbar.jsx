import React, { useState } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Avatar,
    Box,
    Badge,
    Menu,
    MenuItem,
    Divider,
    ListItemIcon,
    ListItemText,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Card,
    CardActionArea,
    CardContent,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import LogoutIcon from '@mui/icons-material/Logout';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import PersonIcon from '@mui/icons-material/Person';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const roles = [
    {
        id: 'customer',
        label: 'Customer',
        subtitle: 'Order & subscribe to meals',
        icon: <ShoppingBagIcon sx={{ fontSize: 32, color: '#FF5722' }} />,
        color: '#FF5722',
        bg: '#FFF3E0',
        dashboard: '/customer/dashboard',
    },
    {
        id: 'maker',
        label: 'Chef / Maker',
        subtitle: 'Manage kitchen & orders',
        icon: <RestaurantIcon sx={{ fontSize: 32, color: '#4CAF50' }} />,
        color: '#4CAF50',
        bg: '#E8F5E9',
        dashboard: '/maker/dashboard',
    },
    {
        id: 'delivery',
        label: 'Delivery Boy',
        subtitle: 'Handle deliveries & routes',
        icon: <DeliveryDiningIcon sx={{ fontSize: 32, color: '#2196F3' }} />,
        color: '#2196F3',
        bg: '#E3F2FD',
        dashboard: '/delivery/dashboard',
    },
];

const Navbar = ({ toggleSidebar, showMenuIcon }) => {
    const { user, logout, dummyLogin } = useAuth();
    const navigate = useNavigate();

    const [anchorEl, setAnchorEl] = useState(null);
    const [switchDialogOpen, setSwitchDialogOpen] = useState(false);

    const openMenu = (e) => setAnchorEl(e.currentTarget);
    const closeMenu = () => setAnchorEl(null);

    const handleLogout = () => {
        closeMenu();
        logout();
        navigate('/');
    };

    const handleSwitchRole = (role) => {
        setSwitchDialogOpen(false);
        dummyLogin(role.id);
        navigate(role.dashboard);
    };

    return (
        <>
            <AppBar
                position="fixed"
                sx={{
                    zIndex: (theme) => theme.zIndex.drawer + 1,
                    background: 'linear-gradient(90deg, #FF5722 0%, #FF8A65 100%)',
                    boxShadow: '0 2px 8px rgba(255,87,34,0.3)',
                }}
            >
                <Toolbar sx={{ minHeight: { xs: 56, sm: 64 } }}>
                    {/* Hamburger for mobile sidebar */}
                    {showMenuIcon && (
                        <IconButton
                            color="inherit"
                            edge="start"
                            onClick={toggleSidebar}
                            sx={{ mr: 1, display: { sm: 'none' } }}
                        >
                            <MenuIcon />
                        </IconButton>
                    )}

                    {/* Logo */}
                    <Typography
                        variant="h6"
                        noWrap
                        sx={{
                            flexGrow: 1,
                            cursor: 'pointer',
                            fontWeight: 800,
                            letterSpacing: 0.5,
                            fontSize: { xs: '1.1rem', sm: '1.25rem' },
                        }}
                        onClick={() => {
                            if (user) navigate(`/${user.role}/dashboard`);
                            else navigate('/');
                        }}
                    >
                        🍱 Swaad
                        {user?.role && (
                            <Typography
                                component="span"
                                variant="caption"
                                sx={{
                                    ml: 1,
                                    px: 1,
                                    py: 0.3,
                                    bgcolor: 'rgba(255,255,255,0.2)',
                                    borderRadius: 1,
                                    fontSize: '0.65rem',
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: 0.5,
                                }}
                            >
                                {user.role}
                            </Typography>
                        )}
                    </Typography>

                    {user ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1 } }}>
                            {/* Notifications */}
                            <IconButton
                                color="inherit"
                                size="small"
                                onClick={() => navigate('/customer/notifications')}
                            >
                                <Badge badgeContent={2} color="error">
                                    <NotificationsIcon />
                                </Badge>
                            </IconButton>

                            {/* User name — hidden on xs */}
                            <Typography
                                variant="body2"
                                sx={{ display: { xs: 'none', md: 'block' }, fontWeight: 600 }}
                            >
                                {user.name}
                            </Typography>

                            {/* Avatar → dropdown */}
                            <IconButton onClick={openMenu} sx={{ p: 0.5 }}>
                                <Avatar
                                    sx={{
                                        width: 34,
                                        height: 34,
                                        bgcolor: 'rgba(255,255,255,0.25)',
                                        color: 'white',
                                        fontWeight: 700,
                                        fontSize: '0.9rem',
                                        border: '2px solid rgba(255,255,255,0.5)',
                                    }}
                                >
                                    {user.name?.[0]?.toUpperCase()}
                                </Avatar>
                            </IconButton>
                        </Box>
                    ) : (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button color="inherit" onClick={() => navigate('/login')} sx={{ fontWeight: 600 }}>
                                Login
                            </Button>
                            <Button
                                variant="outlined"
                                color="inherit"
                                onClick={() => navigate('/signup')}
                                sx={{
                                    fontWeight: 600,
                                    borderColor: 'rgba(255,255,255,0.7)',
                                    display: { xs: 'none', sm: 'flex' },
                                }}
                            >
                                Sign Up
                            </Button>
                        </Box>
                    )}
                </Toolbar>
            </AppBar>

            {/* ── Profile Dropdown ──────────────────────────────────────── */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={closeMenu}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                PaperProps={{
                    sx: { mt: 1, minWidth: 220, borderRadius: 3, boxShadow: '0 8px 24px rgba(0,0,0,0.15)' },
                }}
            >
                <Box sx={{ px: 2, py: 1.5, bgcolor: '#FFF3E0' }}>
                    <Typography variant="subtitle1" fontWeight="bold">{user?.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                        {user?.email || `Logged in as ${user?.role}`}
                    </Typography>
                </Box>
                <Divider />
                <MenuItem onClick={() => { closeMenu(); navigate(`/${user?.role}/dashboard`); }}>
                    <ListItemIcon><PersonIcon fontSize="small" /></ListItemIcon>
                    <ListItemText>My Dashboard</ListItemText>
                </MenuItem>
                <Divider />
                <MenuItem
                    onClick={() => { closeMenu(); setSwitchDialogOpen(true); }}
                    sx={{ color: '#2196F3' }}
                >
                    <ListItemIcon><SwapHorizIcon fontSize="small" sx={{ color: '#2196F3' }} /></ListItemIcon>
                    <ListItemText>Switch Role</ListItemText>
                </MenuItem>
                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                    <ListItemIcon><LogoutIcon fontSize="small" color="error" /></ListItemIcon>
                    <ListItemText>Logout</ListItemText>
                </MenuItem>
            </Menu>

            {/* ── Switch Role Dialog ────────────────────────────────────── */}
            <Dialog
                open={switchDialogOpen}
                onClose={() => setSwitchDialogOpen(false)}
                maxWidth="xs"
                fullWidth
                PaperProps={{ sx: { borderRadius: 4 } }}
            >
                <DialogTitle sx={{ fontWeight: 'bold' }}>Switch Role</DialogTitle>
                <DialogContent sx={{ pt: 0 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Choose how you want to use Swaad:
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        {roles.map((role) => (
                            <Card
                                key={role.id}
                                onClick={() => handleSwitchRole(role)}
                                sx={{
                                    borderRadius: 3,
                                    border: '2px solid',
                                    borderColor: user?.role === role.id ? role.color : '#E0E0E0',
                                    bgcolor: user?.role === role.id ? role.bg : 'white',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    '&:hover': {
                                        borderColor: role.color,
                                        bgcolor: role.bg,
                                        transform: 'translateY(-2px)',
                                        boxShadow: `0 4px 12px ${role.color}30`,
                                    },
                                }}
                            >
                                <CardActionArea>
                                    <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.5 }}>
                                        {role.icon}
                                        <Box sx={{ flex: 1 }}>
                                            <Typography fontWeight="bold">{role.label}</Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {role.subtitle}
                                            </Typography>
                                        </Box>
                                        {user?.role === role.id && (
                                            <Typography variant="caption" sx={{ color: role.color, fontWeight: 700 }}>
                                                Current
                                            </Typography>
                                        )}
                                    </CardContent>
                                </CardActionArea>
                            </Card>
                        ))}
                    </Box>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2 }}>
                    <Button onClick={() => setSwitchDialogOpen(false)} sx={{ borderRadius: 2 }}>
                        Cancel
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default Navbar;
