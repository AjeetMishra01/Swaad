import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    Tabs,
    Tab,
    TextField,
    Button,
    Avatar,
    IconButton,
    Card,
    CardContent,
    Divider,
    Switch,
    FormControlLabel,
    Chip,
    Grid,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';

const CustomerProfile = () => {
    const navigate = useNavigate();
    const [currentTab, setCurrentTab] = useState(0);
    const [editMode, setEditMode] = useState(false);

    // User data (would come from context/API in real app)
    const [userData, setUserData] = useState({
        name: 'Suraj Sitaram Sah',
        email: 'suraj@example.com',
        phone: '+91 98765 43210',
        dateOfBirth: '1995-05-15',
        profilePic: 'https://ui-avatars.com/api/?name=Suraj+Sah&size=200&background=FF5722&color=fff',
    });

    const addresses = [
        {
            id: 1,
            label: 'Home',
            address: 'Flat 204, Building A, Sector 4, Rohini, New Delhi - 110085',
            isDefault: true,
        },
        {
            id: 2,
            label: 'Office',
            address: 'Tower B, 5th Floor, Cyber City, Gurugram - 122002',
            isDefault: false,
        },
    ];

    const paymentMethods = [
        {
            id: 1,
            type: 'card',
            last4: '4242',
            brand: 'Visa',
            expiry: '12/25',
            isDefault: true,
        },
        {
            id: 2,
            type: 'upi',
            upiId: 'suraj@paytm',
            isDefault: false,
        },
    ];

    const preferences = {
        dietary: ['Vegetarian'],
        cuisines: ['North Indian', 'South Indian', 'Chinese'],
        spiceLevel: 'Medium',
        allergies: ['Peanuts'],
    };

    const [notifications, setNotifications] = useState({
        orderUpdates: true,
        subscriptionReminders: true,
        promotions: false,
        weeklyMenu: true,
    });

    // Personal Info Tab
    const PersonalInfoTab = () => (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                <Box sx={{ position: 'relative' }}>
                    <Avatar
                        src={userData.profilePic}
                        sx={{ width: 120, height: 120 }}
                    />
                    <IconButton
                        sx={{
                            position: 'absolute',
                            bottom: 0,
                            right: 0,
                            bgcolor: '#FF5722',
                            color: 'white',
                            '&:hover': { bgcolor: '#E64A19' },
                        }}
                        size="small"
                    >
                        <CameraAltIcon fontSize="small" />
                    </IconButton>
                </Box>
            </Box>

            <Grid container spacing={3}>
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        label="Full Name"
                        value={userData.name}
                        disabled={!editMode}
                        onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="Email"
                        type="email"
                        value={userData.email}
                        disabled={!editMode}
                        onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="Phone Number"
                        value={userData.phone}
                        disabled={!editMode}
                        onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="Date of Birth"
                        type="date"
                        value={userData.dateOfBirth}
                        disabled={!editMode}
                        onChange={(e) => setUserData({ ...userData, dateOfBirth: e.target.value })}
                        InputLabelProps={{ shrink: true }}
                    />
                </Grid>
            </Grid>

            <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                {editMode ? (
                    <>
                        <Button
                            variant="contained"
                            onClick={() => setEditMode(false)}
                            sx={{
                                bgcolor: '#FF5722',
                                '&:hover': { bgcolor: '#E64A19' },
                            }}
                        >
                            Save Changes
                        </Button>
                        <Button
                            variant="outlined"
                            onClick={() => setEditMode(false)}
                        >
                            Cancel
                        </Button>
                    </>
                ) : (
                    <Button
                        variant="contained"
                        startIcon={<EditIcon />}
                        onClick={() => setEditMode(true)}
                        sx={{
                            bgcolor: '#FF5722',
                            '&:hover': { bgcolor: '#E64A19' },
                        }}
                    >
                        Edit Profile
                    </Button>
                )}
            </Box>
        </Box>
    );

    // Addresses Tab
    const AddressesTab = () => (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold">
                    Saved Addresses
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    sx={{
                        bgcolor: '#FF5722',
                        '&:hover': { bgcolor: '#E64A19' },
                    }}
                >
                    Add Address
                </Button>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {addresses.map((addr) => (
                    <Card key={addr.id} sx={{ borderRadius: 2 }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <Box sx={{ flex: 1 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                        <Typography variant="h6" fontWeight="bold">
                                            {addr.label}
                                        </Typography>
                                        {addr.isDefault && (
                                            <Chip label="Default" size="small" color="primary" />
                                        )}
                                    </Box>
                                    <Typography variant="body2" color="text.secondary">
                                        {addr.address}
                                    </Typography>
                                </Box>
                                <Box>
                                    <IconButton size="small">
                                        <EditIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" color="error">
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                ))}
            </Box>
        </Box>
    );

    // Payment Methods Tab
    const PaymentMethodsTab = () => (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold">
                    Payment Methods
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    sx={{
                        bgcolor: '#FF5722',
                        '&:hover': { bgcolor: '#E64A19' },
                    }}
                >
                    Add Payment Method
                </Button>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {paymentMethods.map((method) => (
                    <Card key={method.id} sx={{ borderRadius: 2 }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Box>
                                    {method.type === 'card' ? (
                                        <>
                                            <Typography variant="h6" fontWeight="bold">
                                                {method.brand} •••• {method.last4}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                Expires {method.expiry}
                                            </Typography>
                                        </>
                                    ) : (
                                        <>
                                            <Typography variant="h6" fontWeight="bold">
                                                UPI
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {method.upiId}
                                            </Typography>
                                        </>
                                    )}
                                    {method.isDefault && (
                                        <Chip label="Default" size="small" color="primary" sx={{ mt: 1 }} />
                                    )}
                                </Box>
                                <IconButton color="error">
                                    <DeleteIcon />
                                </IconButton>
                            </Box>
                        </CardContent>
                    </Card>
                ))}
            </Box>
        </Box>
    );

    // Preferences Tab
    const PreferencesTab = () => (
        <Box>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
                Dietary Preferences
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                {['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Jain'].map((pref) => (
                    <Chip
                        key={pref}
                        label={pref}
                        color={preferences.dietary.includes(pref) ? 'primary' : 'default'}
                        onClick={() => { }}
                    />
                ))}
            </Box>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" fontWeight="bold" gutterBottom>
                Favorite Cuisines
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                {preferences.cuisines.map((cuisine) => (
                    <Chip key={cuisine} label={cuisine} color="primary" onDelete={() => { }} />
                ))}
            </Box>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" fontWeight="bold" gutterBottom>
                Spice Level
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                {['Mild', 'Medium', 'Spicy'].map((level) => (
                    <Chip
                        key={level}
                        label={level}
                        color={preferences.spiceLevel === level ? 'primary' : 'default'}
                        onClick={() => { }}
                    />
                ))}
            </Box>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" fontWeight="bold" gutterBottom>
                Allergies
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {preferences.allergies.map((allergy) => (
                    <Chip key={allergy} label={allergy} color="error" onDelete={() => { }} />
                ))}
                <Chip label="+ Add Allergy" variant="outlined" onClick={() => { }} />
            </Box>
        </Box>
    );

    // Settings Tab
    const SettingsTab = () => (
        <Box>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
                Notification Settings
            </Typography>
            <List>
                <ListItem>
                    <ListItemText
                        primary="Order Updates"
                        secondary="Get notified about order status changes"
                    />
                    <ListItemSecondaryAction>
                        <Switch
                            checked={notifications.orderUpdates}
                            onChange={(e) =>
                                setNotifications({ ...notifications, orderUpdates: e.target.checked })
                            }
                            color="primary"
                        />
                    </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                    <ListItemText
                        primary="Subscription Reminders"
                        secondary="Reminders about upcoming deliveries"
                    />
                    <ListItemSecondaryAction>
                        <Switch
                            checked={notifications.subscriptionReminders}
                            onChange={(e) =>
                                setNotifications({ ...notifications, subscriptionReminders: e.target.checked })
                            }
                            color="primary"
                        />
                    </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                    <ListItemText
                        primary="Promotional Offers"
                        secondary="Special deals and discounts"
                    />
                    <ListItemSecondaryAction>
                        <Switch
                            checked={notifications.promotions}
                            onChange={(e) =>
                                setNotifications({ ...notifications, promotions: e.target.checked })
                            }
                            color="primary"
                        />
                    </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                    <ListItemText
                        primary="Weekly Menu Updates"
                        secondary="Get notified about new menu items"
                    />
                    <ListItemSecondaryAction>
                        <Switch
                            checked={notifications.weeklyMenu}
                            onChange={(e) =>
                                setNotifications({ ...notifications, weeklyMenu: e.target.checked })
                            }
                            color="primary"
                        />
                    </ListItemSecondaryAction>
                </ListItem>
            </List>

            <Divider sx={{ my: 3 }} />

            <Button
                variant="outlined"
                color="error"
                startIcon={<LogoutIcon />}
                fullWidth
                onClick={() => navigate('/')}
                sx={{ mt: 2 }}
            >
                Logout
            </Button>
        </Box>
    );

    const tabs = [
        { label: 'Personal Info', component: <PersonalInfoTab /> },
        { label: 'Addresses', component: <AddressesTab /> },
        { label: 'Payment Methods', component: <PaymentMethodsTab /> },
        { label: 'Preferences', component: <PreferencesTab /> },
        { label: 'Settings', component: <SettingsTab /> },
    ];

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
                <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/customer/dashboard')}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h6" fontWeight="bold">
                        My Profile
                    </Typography>
                </Box>
            </Paper>

            <Container maxWidth="md" sx={{ mt: 3 }}>
                {/* Tabs */}
                <Paper sx={{ borderRadius: 3, mb: 3 }}>
                    <Tabs
                        value={currentTab}
                        onChange={(e, newValue) => setCurrentTab(newValue)}
                        variant="scrollable"
                        scrollButtons="auto"
                        sx={{
                            borderBottom: 1,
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
                            <Tab key={index} label={tab.label} />
                        ))}
                    </Tabs>
                </Paper>

                {/* Tab Content */}
                <Paper sx={{ p: 3, borderRadius: 3 }}>
                    {tabs[currentTab].component}
                </Paper>
            </Container>
        </Box>
    );
};

export default CustomerProfile;
