import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Avatar,
    IconButton,
    Chip,
    Tabs,
    Tab,
    Badge,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import SubscriptionsIcon from '@mui/icons-material/Subscriptions';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';

const Notifications = () => {
    const navigate = useNavigate();
    const [selectedTab, setSelectedTab] = useState(0);

    const notifications = [
        {
            id: 1,
            type: 'order',
            title: 'Order Delivered',
            message: "Your order from Mom's Kitchen has been delivered",
            time: '2 hours ago',
            read: false,
            icon: <ShoppingBagIcon />,
            color: '#4CAF50',
        },
        {
            id: 2,
            type: 'subscription',
            title: 'Subscription Reminder',
            message: 'Your weekly meal plan starts tomorrow',
            time: '5 hours ago',
            read: false,
            icon: <SubscriptionsIcon />,
            color: '#2196F3',
        },
        {
            id: 3,
            type: 'promotion',
            title: 'Special Offer!',
            message: 'Get 20% off on your next subscription',
            time: '1 day ago',
            read: true,
            icon: <LocalOfferIcon />,
            color: '#FF5722',
        },
        {
            id: 4,
            type: 'order',
            title: 'Order Confirmed',
            message: 'Your order from Healthy Bites is confirmed',
            time: '2 days ago',
            read: true,
            icon: <ShoppingBagIcon />,
            color: '#4CAF50',
        },
        {
            id: 5,
            type: 'subscription',
            title: 'Meal Customization',
            message: "Don't forget to customize this week's meals",
            time: '3 days ago',
            read: true,
            icon: <SubscriptionsIcon />,
            color: '#2196F3',
        },
    ];

    const tabs = ['All', 'Orders', 'Subscriptions', 'Promotions'];

    const filteredNotifications = notifications.filter((notif) => {
        if (selectedTab === 0) return true;
        if (selectedTab === 1) return notif.type === 'order';
        if (selectedTab === 2) return notif.type === 'subscription';
        if (selectedTab === 3) return notif.type === 'promotion';
        return true;
    });

    const unreadCount = notifications.filter((n) => !n.read).length;

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#F5F5F5', pb: 4 }}>
            {/* Header */}
            <Paper
                sx={{
                    bgcolor: 'white',
                    borderRadius: 0,
                    boxShadow: 1,
                    position: 'sticky',
                    top: 0,
                    zIndex: 100,
                }}
            >
                <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <IconButton onClick={() => navigate('/customer/dashboard')}>
                            <ArrowBackIcon />
                        </IconButton>
                        <Badge badgeContent={unreadCount} color="error">
                            <NotificationsIcon />
                        </Badge>
                        <Typography variant="h6" fontWeight="bold">
                            Notifications
                        </Typography>
                    </Box>
                </Box>

                {/* Filter Tabs */}
                <Tabs
                    value={selectedTab}
                    onChange={(e, newValue) => setSelectedTab(newValue)}
                    variant="fullWidth"
                    sx={{
                        borderTop: 1,
                        borderColor: 'divider',
                        '& .MuiTab-root': {
                            textTransform: 'none',
                            fontWeight: 600,
                        },
                        '& .Mui-selected': {
                            color: '#FF5722',
                        },
                        '& .MuiTabs-indicator': {
                            bgcolor: '#FF5722',
                        },
                    }}
                >
                    {tabs.map((tab, index) => (
                        <Tab key={index} label={tab} />
                    ))}
                </Tabs>
            </Paper>

            <Container maxWidth="md" sx={{ pt: 3 }}>
                {filteredNotifications.length > 0 ? (
                    <Paper sx={{ borderRadius: 3 }}>
                        <List sx={{ p: 0 }}>
                            {filteredNotifications.map((notif, index) => (
                                <React.Fragment key={notif.id}>
                                    <ListItem
                                        sx={{
                                            bgcolor: notif.read ? 'transparent' : '#FFF3E0',
                                            '&:hover': {
                                                bgcolor: notif.read ? '#F5F5F5' : '#FFE0B2',
                                            },
                                            transition: 'background-color 0.2s',
                                        }}
                                        secondaryAction={
                                            <IconButton edge="end" size="small">
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        }
                                    >
                                        <ListItemAvatar>
                                            <Avatar sx={{ bgcolor: notif.color }}>
                                                {notif.icon}
                                            </Avatar>
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary={
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Typography variant="subtitle1" fontWeight="bold">
                                                        {notif.title}
                                                    </Typography>
                                                    {!notif.read && (
                                                        <Chip
                                                            label="New"
                                                            size="small"
                                                            sx={{
                                                                bgcolor: '#FF5722',
                                                                color: 'white',
                                                                height: 20,
                                                                fontSize: '0.7rem',
                                                            }}
                                                        />
                                                    )}
                                                </Box>
                                            }
                                            secondary={
                                                <>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {notif.message}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {notif.time}
                                                    </Typography>
                                                </>
                                            }
                                        />
                                    </ListItem>
                                    {index < filteredNotifications.length - 1 && <Box sx={{ borderBottom: 1, borderColor: 'divider' }} />}
                                </React.Fragment>
                            ))}
                        </List>
                    </Paper>
                ) : (
                    <Paper
                        sx={{
                            p: 6,
                            textAlign: 'center',
                            borderRadius: 3,
                        }}
                    >
                        <NotificationsIcon sx={{ fontSize: 64, color: '#E0E0E0', mb: 2 }} />
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                            No notifications
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            You're all caught up!
                        </Typography>
                    </Paper>
                )}
            </Container>
        </Box>
    );
};

export default Notifications;
