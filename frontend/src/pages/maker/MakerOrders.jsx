import React, { useState, useEffect } from 'react';
import {
    Box, Typography, Paper, Tabs, Tab, CircularProgress,
    Card, CardContent, Chip, List, ListItem, Divider, Stack, IconButton, Button
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import MopedIcon from '@mui/icons-material/Moped';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import { useNavigate, useLocation } from 'react-router-dom';

const MakerOrders = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [tab, setTab] = useState(location.pathname === '/maker/subscribers' ? 1 : 0);
    const [orders, setOrders] = useState([]);
    const [subscriptions, setSubscriptions] = useState([]);
    const [loading, setLoading] = useState(true);

    const activeOrders = orders.filter(o => !['delivered', 'cancelled'].includes(o.status));
    const completedOrders = orders.filter(o => ['delivered', 'cancelled'].includes(o.status));

    const fetchData = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('swaad_token');
            const headers = { 'Authorization': `Bearer ${token}` };

            const [ordRes, subRes] = await Promise.all([
                fetch('http://localhost:5000/api/orders/kitchen', { headers }),
                fetch('http://localhost:5000/api/subscriptions/kitchen/subscribers', { headers })
            ]);

            if (ordRes.ok) {
                const ordData = await ordRes.json();
                setOrders(ordData.orders || []);
            }
            if (subRes.ok) {
                const subData = await subRes.json();
                setSubscriptions(subData.subscriptions || []);
            }
        } catch (error) {
            console.error('Error fetching maker data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleStatusUpdate = async (id, newStatus) => {
        const token = localStorage.getItem('swaad_token');
        try {
            const res = await fetch(`http://localhost:5000/api/orders/${id}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: newStatus })
            });
            if (res.ok) {
                fetchData(); // Refresh to get updated status
            } else {
                alert('Failed to update status');
            }
        } catch (error) {
            console.error('Status update failed', error);
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: '#F5F5F5' }}>
                <CircularProgress color="primary" />
            </Box>
        );
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'warning';
            case 'confirmed': return 'info';
            case 'preparing': return 'secondary';
            case 'out_for_delivery': return 'primary';
            case 'delivered': return 'success';
            case 'cancelled': return 'error';
            default: return 'default';
        }
    };

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#F5F5F5', pb: 8 }}>
            <Paper sx={{ position: 'sticky', top: 0, zIndex: 100, borderRadius: 0 }}>
                <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/maker/dashboard')}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h6" fontWeight="bold">
                        Orders & Subscriptions
                    </Typography>
                </Box>
                <Tabs value={tab} onChange={(e, v) => setTab(v)} variant="fullWidth" textColor="primary" indicatorColor="primary">
                    <Tab icon={<ReceiptLongIcon />} label={`Orders (${orders.length})`} />
                    <Tab icon={<EventAvailableIcon />} label={`Subscriptions (${subscriptions.length})`} />
                </Tabs>
            </Paper>

            <Box sx={{ p: 2, maxWidth: 800, mx: 'auto' }}>
                {tab === 0 && (
                    <Stack spacing={2}>
                        {orders.length === 0 ? (
                            <Typography textAlign="center" color="text.secondary" mt={4}>No single orders yet.</Typography>
                        ) : (
                            <>
                                <Typography variant="h6" fontWeight="bold" sx={{ mt: 2 }}>Active Orders ({activeOrders.length})</Typography>
                                {activeOrders.map(order => (
                                    <Card key={order._id} sx={{ borderRadius: 3, boxShadow: 2, mb: 2 }}>
                                        <CardContent>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                                <Typography variant="subtitle1" fontWeight="bold">
                                                    Order for {new Date(order.deliveryDate).toLocaleDateString()}
                                                </Typography>
                                                <Chip label={order.status.replace('_', ' ').toUpperCase()} size="small" color={getStatusColor(order.status)} />
                                            </Box>
                                            <Divider sx={{ my: 1 }} />
                                            <Typography variant="body2" color="text.secondary">
                                                <strong>Customer:</strong> {order.customer?.name} ({order.customer?.phone})
                                            </Typography>
                                            {order.address && (
                                                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                                    <strong>Delivery Address:</strong> {order.address}
                                                </Typography>
                                            )}
                                            <List dense sx={{ py: 0 }}>
                                                {order.items.map((item, idx) => (
                                                    <ListItem key={idx} sx={{ px: 0 }}>
                                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                                                            <Typography variant="body2">{item.quantity}x {item.name}</Typography>
                                                            <Typography variant="body2" fontWeight="bold">₹{item.price}</Typography>
                                                        </Box>
                                                    </ListItem>
                                                ))}
                                            </List>

                                            {/* Action buttons based on status */}
                                            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                                                {order.status === 'pending' && <Button size="small" variant="contained" onClick={() => handleStatusUpdate(order._id, 'confirmed')}>Accept Order</Button>}
                                                {order.status === 'confirmed' && <Button size="small" variant="contained" color="secondary" onClick={() => handleStatusUpdate(order._id, 'preparing')}>Start Preparing</Button>}
                                                {order.status === 'preparing' && <Button size="small" variant="contained" color="primary" onClick={() => handleStatusUpdate(order._id, 'out_for_delivery')} startIcon={<MopedIcon />}>Send for Delivery</Button>}
                                                {order.status === 'out_for_delivery' && <Button size="small" variant="contained" color="success" onClick={() => handleStatusUpdate(order._id, 'delivered')} startIcon={<CheckCircleIcon />}>Mark Delivered</Button>}
                                            </Stack>
                                        </CardContent>
                                    </Card>
                                ))}

                                {completedOrders.length > 0 && (
                                    <>
                                        <Typography variant="h6" fontWeight="bold" sx={{ mt: 4 }}>Completed Orders ({completedOrders.length})</Typography>
                                        {completedOrders.map(order => (
                                            <Card key={order._id} sx={{ borderRadius: 3, boxShadow: 1, mb: 2, opacity: 0.8 }}>
                                                <CardContent>
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                                        <Typography variant="subtitle1" fontWeight="bold">
                                                            Order for {new Date(order.deliveryDate).toLocaleDateString()}
                                                        </Typography>
                                                        <Chip label={order.status.replace('_', ' ').toUpperCase()} size="small" color={getStatusColor(order.status)} />
                                                    </Box>
                                                    <Typography variant="body2" color="text.secondary">
                                                        <strong>Customer:</strong> {order.customer?.name}
                                                    </Typography>
                                                    {order.address && (
                                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                                            <strong>Address:</strong> {order.address}
                                                        </Typography>
                                                    )}
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </>
                                )}
                            </>
                        )}
                    </Stack>
                )}

                {tab === 1 && (
                    <Stack spacing={2}>
                        {subscriptions.length === 0 ? (
                            <Typography textAlign="center" color="text.secondary" mt={4}>No active subscribers yet.</Typography>
                        ) : (
                            subscriptions.map(sub => (
                                <Card key={sub._id} sx={{ borderRadius: 3, boxShadow: 2 }}>
                                    <CardContent>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                            <Typography variant="subtitle1" fontWeight="bold" textTransform="capitalize">
                                                {sub.planType} Subscriber
                                            </Typography>
                                            <Chip label={sub.status.toUpperCase()} size="small" color={sub.status === 'active' ? 'success' : 'default'} />
                                        </Box>
                                        <Divider sx={{ my: 1 }} />
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                            <strong>Customer:</strong> {sub.customer?.name} ({sub.customer?.phone})
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Valid:</strong> {new Date(sub.startDate).toLocaleDateString()} to {new Date(sub.endDate).toLocaleDateString()}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                            <strong>Deliver TO:</strong> {sub.address}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            ))
                        )}
                    </Stack>
                )}
            </Box>
        </Box>
    );
};

export default MakerOrders;
