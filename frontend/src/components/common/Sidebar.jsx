import React from 'react';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Box } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import ListAltIcon from '@mui/icons-material/ListAlt';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PersonIcon from '@mui/icons-material/Person';
import HistoryIcon from '@mui/icons-material/History';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 240;

const Sidebar = ({ open, onClose, role }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = {
        customer: [
            { text: 'Browse Makers', icon: <RestaurantMenuIcon />, path: '/customer/dashboard' },
            { text: 'My Subscriptions', icon: <ListAltIcon />, path: '/customer/subscriptions' },
            { text: 'Order History', icon: <HistoryIcon />, path: '/customer/history' },
            { text: 'Profile', icon: <PersonIcon />, path: '/customer/profile' },
        ],
        maker: [
            { text: 'Dashboard', icon: <DashboardIcon />, path: '/maker/dashboard' },
            { text: 'Menu Management', icon: <RestaurantMenuIcon />, path: '/maker/menu' },
            { text: 'Orders & Prep', icon: <ListAltIcon />, path: '/maker/orders' },
            { text: 'Subscribers', icon: <PersonIcon />, path: '/maker/subscribers' },
        ],
        delivery: [
            { text: 'My Route', icon: <LocalShippingIcon />, path: '/delivery/dashboard' },
            { text: 'Delivery History', icon: <HistoryIcon />, path: '/delivery/history' },
        ],
    };

    const drawerContent = (
        <Box>
            <Toolbar /> {/* Spacer for Navbar */}
            <List>
                {(menuItems[role] || []).map((item) => (
                    <ListItem key={item.text} disablePadding>
                        <ListItemButton
                            selected={location.pathname === item.path}
                            onClick={() => { navigate(item.path); onClose(); }}
                        >
                            <ListItemIcon color={location.pathname === item.path ? 'primary' : 'inherit'}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
            {/* Mobile Drawer */}
            <Drawer
                variant="temporary"
                open={open}
                onClose={onClose}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: 'block', sm: 'none' },
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                }}
            >
                {drawerContent}
            </Drawer>

            {/* Desktop Drawer */}
            <Drawer
                variant="permanent"
                sx={{
                    display: { xs: 'none', sm: 'block' },
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                }}
                open
            >
                {drawerContent}
            </Drawer>
        </Box>
    );
};

export default Sidebar;
