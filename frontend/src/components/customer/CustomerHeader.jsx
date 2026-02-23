
import React, { useState } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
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
    Button,
    Card,
    CardActionArea,
    CardContent,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    Tabs,
    Tab,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import ListAltIcon from '@mui/icons-material/ListAlt';
import HistoryIcon from '@mui/icons-material/History';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const roles = [
    {
        id: 'customer',
        label: 'Customer',
        subtitle: 'Order & subscribe to meals',
        icon: <ShoppingBagIcon sx={{ fontSize: 36, color: '#FF5722' }} />,
        color: '#FF5722',
        bg: '#FFF3E0',
        dashboard: '/customer/dashboard',
    },
    {
        id: 'maker',
        label: 'Chef / Maker',
        subtitle: 'Manage kitchen & orders',
        icon: <RestaurantIcon sx={{ fontSize: 36, color: '#4CAF50' }} />,
        color: '#4CAF50',
        bg: '#E8F5E9',
        dashboard: '/maker/dashboard',
    },
    {
        id: 'delivery',
        label: 'Delivery Boy',
        subtitle: 'Handle deliveries & routes',
        icon: <DeliveryDiningIcon sx={{ fontSize: 36, color: '#2196F3' }} />,
        color: '#2196F3',
        bg: '#E3F2FD',
        dashboard: '/delivery/dashboard',
    },
];

// Nav tabs shown in the horizontal bar
const navTabs = [
    { label: 'Home', icon: <HomeIcon sx={{ fontSize: 18 }} />, path: '/customer/dashboard' },
    { label: 'Browse', icon: <RestaurantIcon sx={{ fontSize: 18 }} />, path: '/customer/browse' },
    { label: 'Subscriptions', icon: <ListAltIcon sx={{ fontSize: 18 }} />, path: '/customer/subscriptions' },
    { label: 'History', icon: <HistoryIcon sx={{ fontSize: 18 }} />, path: '/customer/history' },
    { label: 'Meal Plan', icon: <CalendarMonthIcon sx={{ fontSize: 18 }} />, path: '/customer/meals/customize' },
];

// Drawer-only items (not in top tabs)
const drawerExtraItems = [
    { text: 'Saved Kitchens', icon: <FavoriteIcon />, path: '/customer/saved' },
    { text: 'Notifications', icon: <NotificationsIcon />, path: '/customer/notifications' },
    { text: 'My Profile', icon: <PersonIcon />, path: '/customer/profile' },
    { text: 'Refer & Earn', icon: <CardGiftcardIcon />, path: '/customer/referral' },
    { text: 'Help & Support', icon: <HelpOutlineIcon />, path: '/customer/help' },
];

const CustomerHeader = ({ title = 'Swaad' }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout, dummyLogin } = useAuth();

    const [anchorEl, setAnchorEl] = useState(null);
    const [switchDialogOpen, setSwitchDialogOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const openMenu = (e) => setAnchorEl(e.currentTarget);
    const closeMenu = () => setAnchorEl(null);

    // Which tab is active?
    const activeTab = navTabs.findIndex((t) => location.pathname.startsWith(t.path));

    const handleTabChange = (_, idx) => {
        navigate(navTabs[idx].path);
    };

    const handleLogout = () => {
        closeMenu();
        setDrawerOpen(false);
        logout();
        navigate('/');
    };

    const handleSwitchRole = (role) => {
        setSwitchDialogOpen(false);
        dummyLogin(role.id);
        navigate(role.dashboard);
    };

    const handleDrawerNav = (path) => {
        setDrawerOpen(false);
        navigate(path);
    };

    /* ─── Drawer content ─────────────────────────────────────────── */
    const drawerContent = (
        <Box sx={{ width: 270, height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <Box sx={{ background: 'linear-gradient(135deg, #FF5722 0%, #FF8A65 100%)', px: 2.5, py: 3, color: 'white' }}>
                <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: 0.5, mb: 1 }}>
                    🍱 {title}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ width: 42, height: 42, bgcolor: 'rgba(255,255,255,0.25)', color: 'white', fontWeight: 700, fontSize: '1rem', border: '2px solid rgba(255,255,255,0.5)' }}>
                        {user?.name?.[0]?.toUpperCase() || 'U'}
                    </Avatar>
                    <Box>
                        <Typography variant="subtitle2" fontWeight="bold">{user?.name || 'User'}</Typography>
                        <Typography variant="caption" sx={{ opacity: 0.85 }}>{user?.email || 'Customer'}</Typography>
                    </Box>
                </Box>
            </Box>

            {/* All nav tabs + extras */}
            <Box sx={{ flex: 1, overflowY: 'auto', py: 1 }}>
                <List dense>
                    {[...navTabs.map(t => ({ text: t.label, icon: t.icon, path: t.path })), ...drawerExtraItems].map((item) => {
                        const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
                        return (
                            <ListItem key={item.text} disablePadding>
                                <ListItemButton
                                    onClick={() => handleDrawerNav(item.path)}
                                    sx={{
                                        mx: 1, borderRadius: 2, mb: 0.5,
                                        bgcolor: isActive ? '#FFF3E0' : 'transparent',
                                        color: isActive ? '#FF5722' : 'inherit',
                                        '&:hover': { bgcolor: '#FFF3E0', color: '#FF5722' },
                                    }}
                                >
                                    <ListItemIcon sx={{ color: isActive ? '#FF5722' : 'text.secondary', minWidth: 40 }}>
                                        {item.icon}
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={item.text}
                                        primaryTypographyProps={{ fontWeight: isActive ? 700 : 500, fontSize: '0.9rem' }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        );
                    })}
                </List>

                <Divider sx={{ mx: 2, my: 1 }} />

                <List dense>
                    <ListItem disablePadding>
                        <ListItemButton
                            onClick={() => { setDrawerOpen(false); setSwitchDialogOpen(true); }}
                            sx={{ mx: 1, borderRadius: 2, mb: 0.5, color: '#2196F3', '&:hover': { bgcolor: '#E3F2FD' } }}
                        >
                            <ListItemIcon sx={{ color: '#2196F3', minWidth: 40 }}><SwapHorizIcon /></ListItemIcon>
                            <ListItemText primary="Switch Role" primaryTypographyProps={{ fontWeight: 500, fontSize: '0.9rem' }} />
                        </ListItemButton>
                    </ListItem>
                </List>
            </Box>

            {/* Logout */}
            <Box sx={{ p: 1.5, borderTop: '1px solid #F0F0F0' }}>
                <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: 'error.main', '&:hover': { bgcolor: '#FFEBEE' } }}>
                    <ListItemIcon sx={{ color: 'error.main', minWidth: 40 }}><LogoutIcon /></ListItemIcon>
                    <ListItemText primary="Logout" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.9rem' }} />
                </ListItemButton>
            </Box>
        </Box>
    );

    return (
        <>
            {/* ════════════════════════════════════════════════════════
                TOP BAR  — white, clean, like the reference image
            ════════════════════════════════════════════════════════ */}
            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    bgcolor: 'white',
                    borderBottom: '1px solid #E8E8E8',
                    color: 'text.primary',
                }}
            >
                {/* ── Row 1: Logo + right icons ── */}
                <Toolbar
                    sx={{
                        minHeight: { xs: 52, sm: 56 },
                        px: { xs: 1.5, sm: 3 },
                        borderBottom: '1px solid #F0F0F0',
                    }}
                >
                    {/* Hamburger — visible on all sizes */}
                    <IconButton
                        edge="start"
                        onClick={() => setDrawerOpen(true)}
                        sx={{ mr: 1, color: 'text.secondary' }}
                        aria-label="open menu"
                    >
                        <MenuIcon />
                    </IconButton>

                    {/* Logo */}
                    <Typography
                        variant="h6"
                        fontWeight={800}
                        sx={{
                            flexGrow: 1,
                            cursor: 'pointer',
                            fontSize: { xs: '1.05rem', sm: '1.2rem' },
                            background: 'linear-gradient(90deg, #FF5722, #FF8A65)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            letterSpacing: 0.3,
                        }}
                        onClick={() => navigate('/customer/dashboard')}
                    >
                        🍱 {title}
                    </Typography>

                    {/* Right icons */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1 } }}>
                        <IconButton size="small" onClick={() => navigate('/customer/notifications')} sx={{ color: 'text.secondary' }}>
                            <Badge badgeContent={2} color="error">
                                <NotificationsIcon fontSize="small" />
                            </Badge>
                        </IconButton>

                        <IconButton
                            size="small"
                            onClick={() => navigate('/customer/saved')}
                            sx={{ color: 'text.secondary', display: { xs: 'none', sm: 'flex' } }}
                        >
                            <FavoriteIcon fontSize="small" />
                        </IconButton>

                        {/* Avatar */}
                        <IconButton onClick={openMenu} sx={{ p: 0.5 }}>
                            <Avatar
                                sx={{
                                    width: 32,
                                    height: 32,
                                    bgcolor: '#FF5722',
                                    color: 'white',
                                    fontWeight: 700,
                                    fontSize: '0.85rem',
                                }}
                            >
                                {user?.name?.[0]?.toUpperCase() || 'U'}
                            </Avatar>
                        </IconButton>
                    </Box>
                </Toolbar>

                {/* ── Row 2: Horizontal nav tabs (desktop) ── */}
                <Box sx={{ display: { xs: 'none', md: 'block' }, px: 2 }}>
                    <Tabs
                        value={activeTab === -1 ? false : activeTab}
                        onChange={handleTabChange}
                        TabIndicatorProps={{
                            style: { backgroundColor: '#FF5722', height: 3, borderRadius: '3px 3px 0 0' },
                        }}
                        sx={{
                            minHeight: 44,
                            '& .MuiTab-root': {
                                minHeight: 44,
                                textTransform: 'none',
                                fontWeight: 500,
                                fontSize: '0.875rem',
                                color: '#666',
                                px: 2,
                                gap: 0.75,
                                '&.Mui-selected': { color: '#FF5722', fontWeight: 700 },
                                '&:hover': { color: '#FF5722', bgcolor: '#FFF3E0', borderRadius: '8px 8px 0 0' },
                            },
                        }}
                    >
                        {navTabs.map((tab) => (
                            <Tab
                                key={tab.path}
                                icon={tab.icon}
                                iconPosition="start"
                                label={tab.label}
                            />
                        ))}
                    </Tabs>
                </Box>

                {/* ── Row 2 (mobile): scrollable tabs, icon-only ── */}
                <Box sx={{ display: { xs: 'block', md: 'none' }, px: 1 }}>
                    <Tabs
                        value={activeTab === -1 ? false : activeTab}
                        onChange={handleTabChange}
                        variant="scrollable"
                        scrollButtons="auto"
                        TabIndicatorProps={{
                            style: { backgroundColor: '#FF5722', height: 3, borderRadius: '3px 3px 0 0' },
                        }}
                        sx={{
                            minHeight: 40,
                            '& .MuiTab-root': {
                                minHeight: 40,
                                textTransform: 'none',
                                fontWeight: 500,
                                fontSize: '0.75rem',
                                color: '#666',
                                px: 1.5,
                                gap: 0.5,
                                '&.Mui-selected': { color: '#FF5722', fontWeight: 700 },
                            },
                        }}
                    >
                        {navTabs.map((tab) => (
                            <Tab
                                key={tab.path}
                                icon={tab.icon}
                                iconPosition="start"
                                label={tab.label}
                            />
                        ))}
                    </Tabs>
                </Box>
            </AppBar>

            {/* ── Hamburger Side Drawer ─────────────────────────────── */}
            <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                PaperProps={{ sx: { borderRadius: '0 16px 16px 0', boxShadow: '4px 0 24px rgba(0,0,0,0.15)' } }}
            >
                {drawerContent}
            </Drawer>

            {/* ── Profile Dropdown Menu ─────────────────────────────── */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={closeMenu}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                PaperProps={{ sx: { mt: 1, minWidth: 220, borderRadius: 3, boxShadow: '0 8px 24px rgba(0,0,0,0.15)' } }}
            >
                <Box sx={{ px: 2, py: 1.5, bgcolor: '#FFF3E0' }}>
                    <Typography variant="subtitle1" fontWeight="bold">{user?.name || 'User'}</Typography>
                    <Typography variant="caption" color="text.secondary">{user?.email || 'Logged in as Customer'}</Typography>
                </Box>
                <Divider />
                <MenuItem onClick={() => { closeMenu(); navigate('/customer/profile'); }}>
                    <ListItemIcon><PersonIcon fontSize="small" /></ListItemIcon>
                    <ListItemText>My Profile</ListItemText>
                </MenuItem>
                <MenuItem onClick={() => { closeMenu(); navigate('/customer/history'); }}>
                    <ListItemIcon><ShoppingBagIcon fontSize="small" /></ListItemIcon>
                    <ListItemText>Order History</ListItemText>
                </MenuItem>
                <MenuItem onClick={() => { closeMenu(); navigate('/customer/referral'); }}>
                    <ListItemIcon><CardGiftcardIcon fontSize="small" /></ListItemIcon>
                    <ListItemText>Refer & Earn</ListItemText>
                </MenuItem>
                <MenuItem onClick={() => { closeMenu(); navigate('/customer/help'); }}>
                    <ListItemIcon><HelpOutlineIcon fontSize="small" /></ListItemIcon>
                    <ListItemText>Help & Support</ListItemText>
                </MenuItem>
                <Divider />
                <MenuItem onClick={() => { closeMenu(); setSwitchDialogOpen(true); }} sx={{ color: '#2196F3' }}>
                    <ListItemIcon><SwapHorizIcon fontSize="small" sx={{ color: '#2196F3' }} /></ListItemIcon>
                    <ListItemText>Switch Role</ListItemText>
                </MenuItem>
                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                    <ListItemIcon><LogoutIcon fontSize="small" color="error" /></ListItemIcon>
                    <ListItemText>Logout</ListItemText>
                </MenuItem>
            </Menu>

            {/* ── Switch Role Dialog ────────────────────────────────── */}
            <Dialog open={switchDialogOpen} onClose={() => setSwitchDialogOpen(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 4 } }}>
                <DialogTitle sx={{ fontWeight: 'bold', pb: 1 }}>Switch Role</DialogTitle>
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
                                    borderRadius: 3, border: '2px solid',
                                    borderColor: user?.role === role.id ? role.color : '#E0E0E0',
                                    bgcolor: user?.role === role.id ? role.bg : 'white',
                                    cursor: 'pointer', transition: 'all 0.2s',
                                    '&:hover': { borderColor: role.color, bgcolor: role.bg, transform: 'translateY(-2px)', boxShadow: `0 4px 12px ${role.color}30` },
                                }}
                            >
                                <CardActionArea>
                                    <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.5 }}>
                                        {role.icon}
                                        <Box>
                                            <Typography fontWeight="bold">{role.label}</Typography>
                                            <Typography variant="caption" color="text.secondary">{role.subtitle}</Typography>
                                        </Box>
                                        {user?.role === role.id && (
                                            <Box sx={{ ml: 'auto' }}>
                                                <Typography variant="caption" sx={{ color: role.color, fontWeight: 700 }}>Current</Typography>
                                            </Box>
                                        )}
                                    </CardContent>
                                </CardActionArea>
                            </Card>
                        ))}
                    </Box>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2 }}>
                    <Button onClick={() => setSwitchDialogOpen(false)} sx={{ borderRadius: 2 }}>Cancel</Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default CustomerHeader;
