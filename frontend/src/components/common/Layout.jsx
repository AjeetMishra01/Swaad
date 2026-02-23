import React, { useState } from 'react';
import { Box, Toolbar, CssBaseline } from '@mui/material';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from 'react-router-dom';

const drawerWidth = 240;

const Layout = ({ children }) => {
    const { user } = useAuth();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

    // Sidebar only for maker/delivery routes
    const isCustomerRoute = location.pathname.startsWith('/customer/');
    const showSidebar = user && !isCustomerRoute;

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            <CssBaseline />

            {/* Navbar — always visible, fixed orange, on every page */}
            <Navbar toggleSidebar={handleDrawerToggle} showMenuIcon={showSidebar} />

            {/* Sidebar — only for maker/delivery */}
            {showSidebar && (
                <Sidebar
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    role={user.role}
                />
            )}

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: showSidebar
                        ? { sm: `calc(100% - ${drawerWidth}px)` }
                        : '100%',
                    p: showSidebar ? 3 : 0,
                    overflowX: 'hidden',
                }}
            >
                {/* Spacer so content doesn't hide behind fixed Navbar */}
                <Toolbar sx={{ minHeight: { xs: '56px !important', sm: '64px !important' } }} />
                {children}
            </Box>
        </Box>
    );
};

export default Layout;
