import React, { useState, useEffect } from 'react';
import {
    Box, Typography, Paper, TextField, Button, Grid, Stack,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    IconButton, MenuItem
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const MenuManager = () => {
    const [kitchen, setKitchen] = useState(null);
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);

    // Kitchen Creation Form State
    const [kitchenName, setKitchenName] = useState('');
    const [city, setCity] = useState('');
    const [area, setArea] = useState('');

    // Menu Item Creation Form State
    const [itemName, setItemName] = useState('');
    const [category, setCategory] = useState('Lunch');
    const [price, setPrice] = useState('');
    const [isVeg, setIsVeg] = useState(true);

    // Subscription Plans State
    const [weeklyPrice, setWeeklyPrice] = useState('');
    const [monthlyPrice, setMonthlyPrice] = useState('');

    const token = localStorage.getItem('swaad_token');
    const headers = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
    };

    const fetchKitchenAndMenu = async () => {
        setLoading(true);
        try {
            const kRes = await fetch('http://localhost:5000/api/kitchens/maker/mine', { headers });
            if (kRes.ok) {
                const kData = await kRes.json();
                setKitchen(kData.kitchen);
                
                // Set subscription prices if they exist
                const plans = kData.kitchen.plans || [];
                const wPlan = plans.find(p => p.type === 'weekly');
                const mPlan = plans.find(p => p.type === 'monthly');
                setWeeklyPrice(wPlan ? wPlan.price : (kData.kitchen.startingPrice * 7 || 800));
                setMonthlyPrice(mPlan ? mPlan.price : (kData.kitchen.startingPrice * 26 || 2800));
                
                const mRes = await fetch(`http://localhost:5000/api/menu/kitchen/${kData.kitchen._id}`);
                if (mRes.ok) {
                    const mData = await mRes.json();
                    setMenuItems(mData.items);
                }
            } else {
                setKitchen(null); // implies kitchen needs to be created
            }
        } catch (error) {
            console.error('Error fetching kitchen and menu', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchKitchenAndMenu();
    }, []);

    const handleCreateKitchen = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/kitchens', {
                method: 'POST',
                headers,
                body: JSON.stringify({ name: kitchenName, city, area, mealTypes: ['Lunch', 'Dinner'] })
            });
            if (res.ok) {
                fetchKitchenAndMenu();
            } else {
                const data = await res.json();
                alert(data.message || 'Failed to create kitchen');
            }
        } catch (error) {
            console.error('Kitchen creation error:', error);
        }
    };

    const handleAddMenuItem = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/menu', {
                method: 'POST',
                headers,
                body: JSON.stringify({ name: itemName, category, price: Number(price), isVeg })
            });
            if (res.ok) {
                setItemName('');
                setPrice('');
                fetchKitchenAndMenu();
            } else {
                const data = await res.json();
                alert(data.message || 'Failed to add menu item');
            }
        } catch (error) {
            console.error('Menu item addition error:', error);
        }
    };

    const handleDeleteItem = async (id) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return;
        try {
            const res = await fetch(`http://localhost:5000/api/menu/${id}`, {
                method: 'DELETE',
                headers
            });
            if (res.ok) fetchKitchenAndMenu();
        } catch (error) {
            console.error('Menu deletion error:', error);
        }
    };

    const handleUpdateSubscriptions = async (e) => {
        e.preventDefault();
        try {
            const updatedPlans = [
                { type: 'weekly', price: Number(weeklyPrice), features: ['Mon–Sat Lunch', 'Rotational Menu'] },
                { type: 'monthly', price: Number(monthlyPrice), features: ['Mon–Sat Lunch', 'Includes Weekends'] }
            ];
            
            const res = await fetch(`http://localhost:5000/api/kitchens/${kitchen._id}`, {
                method: 'PUT',
                headers,
                body: JSON.stringify({ plans: updatedPlans })
            });

            if (res.ok) {
                alert('Subscription plans updated successfully!');
                fetchKitchenAndMenu();
            } else {
                const data = await res.json();
                alert(data.message || 'Failed to update plans');
            }
        } catch (error) {
            console.error('Subscription update error:', error);
        }
    };

    if (loading) return <Typography sx={{p:4}}>Loading...</Typography>;

    if (!kitchen) {
        return (
            <Box sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
                <Typography variant="h4" gutterBottom>Setup Your Kitchen Profile</Typography>
                <Paper sx={{ p: 3 }}>
                    <form onSubmit={handleCreateKitchen}>
                        <Stack spacing={2}>
                            <TextField label="Kitchen Name" required value={kitchenName} onChange={(e) => setKitchenName(e.target.value)} />
                            <TextField label="City" required value={city} onChange={(e) => setCity(e.target.value)} />
                            <TextField label="Area / Locality" required value={area} onChange={(e) => setArea(e.target.value)} />
                            <Button type="submit" variant="contained" color="primary">Create Kitchen</Button>
                        </Stack>
                    </form>
                </Paper>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" gutterBottom>Manage Your Menu: {kitchen.name}</Typography>
            
            <Grid container spacing={4}>
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>Add New Item</Typography>
                        <form onSubmit={handleAddMenuItem}>
                            <Stack spacing={2}>
                                <TextField label="Item Name" required value={itemName} onChange={(e)=>setItemName(e.target.value)} />
                                <TextField select label="Category" value={category} onChange={(e)=>setCategory(e.target.value)}>
                                    {['Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Dessert'].map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                                </TextField>
                                <TextField label="Price (₹)" type="number" required value={price} onChange={(e)=>setPrice(e.target.value)} />
                                <TextField select label="Type" value={isVeg} onChange={(e)=>setIsVeg(e.target.value === 'true')}>
                                    <MenuItem value="true">Vegetarian</MenuItem>
                                    <MenuItem value="false">Non-Vegetarian</MenuItem>
                                </TextField>
                                <Button type="submit" variant="contained" color="primary">Add Item</Button>
                            </Stack>
                        </form>
                    </Paper>

                    <Paper sx={{ p: 3, mt: 4 }}>
                        <Typography variant="h6" gutterBottom>Subscription Plans Pricing</Typography>
                        <form onSubmit={handleUpdateSubscriptions}>
                            <Stack spacing={2}>
                                <TextField 
                                    label="Weekly Plan Price (₹)" 
                                    type="number" 
                                    required 
                                    value={weeklyPrice} 
                                    onChange={(e)=>setWeeklyPrice(e.target.value)} 
                                    helperText="Price for a 6-day week plan"
                                />
                                <TextField 
                                    label="Monthly Plan Price (₹)" 
                                    type="number" 
                                    required 
                                    value={monthlyPrice} 
                                    onChange={(e)=>setMonthlyPrice(e.target.value)} 
                                    helperText="Price for a full month plan"
                                />
                                <Button type="submit" variant="outlined" color="primary">Save Plan Pricing</Button>
                            </Stack>
                        </form>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>Current Menu</Typography>
                        {menuItems.length === 0 ? (
                            <Typography color="text.secondary">No items in your menu yet.</Typography>
                        ) : (
                            <TableContainer>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Name</TableCell>
                                            <TableCell>Type</TableCell>
                                            <TableCell>Category</TableCell>
                                            <TableCell>Price</TableCell>
                                            <TableCell align="right">Actions</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {menuItems.map((item) => (
                                            <TableRow key={item._id}>
                                                <TableCell>{item.name}</TableCell>
                                                <TableCell>{item.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}</TableCell>
                                                <TableCell>{item.category}</TableCell>
                                                <TableCell>₹{item.price}</TableCell>
                                                <TableCell align="right">
                                                    <IconButton color="error" onClick={() => handleDeleteItem(item._id)}>
                                                        <DeleteIcon />
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default MenuManager;
