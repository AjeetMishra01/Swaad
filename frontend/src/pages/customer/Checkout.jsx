import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    Button,
    IconButton,
    Radio,
    RadioGroup,
    FormControlLabel,
    Divider,
    Stepper,
    Step,
    StepLabel,
    Card,
    CardContent,
    Chip,
    TextField,
    Grid,
    List,
    ListItem,
    ListItemText,
    Checkbox,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useNavigate, useLocation } from 'react-router-dom';

const Checkout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const kitchenData = location.state || {
        kitchenName: "Mom's Kitchen",
        kitchenId: 1,
    };

    const intent = location.state?.intent || 'subscription';

    // Determine dynamic steps based on intent
    const steps = intent === 'order'
        ? ['Review Item', 'Delivery Date & Address', 'Payment', 'Confirm']
        : ['Select Plan', 'Delivery Address', 'Payment', 'Review & Confirm'];

    const [activeStep, setActiveStep] = useState(0);
    const [selectedPlan, setSelectedPlan] = useState('monthly');
    const [selectedPayment, setSelectedPayment] = useState('card');

    const [savedAddresses, setSavedAddresses] = React.useState([]);
    const [selectedAddress, setSelectedAddress] = useState('new');
    const [saveToProfile, setSaveToProfile] = useState(false);
    
    // Address fields
    const [customAddress, setCustomAddress] = useState({
        houseNumber: '', street: '', city: 'New Delhi', pincode: '110085'
    });

    React.useEffect(() => {
        const fetchAddresses = async () => {
            try {
                const token = localStorage.getItem('swaad_token');
                if(!token) return;
                const res = await fetch('http://localhost:5000/api/users/addresses', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if(res.ok) {
                    const data = await res.json();
                    if(data.addresses && data.addresses.length > 0) {
                        setSavedAddresses(data.addresses);
                        setSelectedAddress(data.addresses[0]._id);
                    } else {
                        setSelectedAddress('new');
                    }
                }
            } catch(e) { console.error('Error fetching addresses:', e); }
        };
        fetchAddresses();
    }, []);

    // Set a sensible default start date (tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const [startDate, setStartDate] = useState(tomorrow.toISOString().split('T')[0]);

    // Get plans dynamically from kitchen
    const plans = kitchenData.plans || [
        {
            id: 'weekly',
            name: 'Weekly Plan',
            price: kitchenData.startingPrice ? kitchenData.startingPrice * 7 : 800,
            period: 'week',
            features: ['Mon–Sat Lunch', 'Rotational Menu'],
        },
        {
            id: 'monthly',
            name: 'Monthly Plan',
            price: kitchenData.startingPrice ? kitchenData.startingPrice * 26 : 2800,
            period: 'month',
            features: ['Mon–Sat Lunch', 'Includes Weekends'],
            popular: true,
        },
    ];

    const paymentMethods = [
        { id: 'card', label: 'Credit / Debit Card', icon: <CreditCardIcon /> },
        { id: 'upi', label: 'UPI', icon: <PhoneAndroidIcon /> },
        { id: 'netbanking', label: 'Net Banking', icon: <AccountBalanceIcon /> },
    ];

    const selectedPlanData = plans.find((p) => p.id === selectedPlan);

    let fullAddress = '';
    if (selectedAddress === 'new') {
        fullAddress = `${customAddress.houseNumber}, ${customAddress.street}, ${customAddress.city}, ${customAddress.pincode}`;
    } else {
        const savedData = savedAddresses.find(a => a._id === selectedAddress);
        if (savedData) fullAddress = savedData.street;
    }

    const handleNext = () => setActiveStep((prev) => prev + 1);
    const handleBack = () => setActiveStep((prev) => prev - 1);

    const handleConfirm = async () => {
        const token = localStorage.getItem('swaad_token');
        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        };

        if (selectedAddress === 'new') {
            if (!customAddress.houseNumber || !customAddress.street || !customAddress.city || !customAddress.pincode) {
                alert("Please fill out all address fields.");
                return;
            }

            if (saveToProfile) {
                try {
                    await fetch('http://localhost:5000/api/users/addresses', {
                        method: 'POST',
                        headers,
                        body: JSON.stringify({
                            label: 'Home',
                            street: fullAddress,
                            city: customAddress.city,
                            state: 'Delhi',
                            pincode: customAddress.pincode,
                            isDefault: false
                        })
                    });
                } catch (e) {
                    console.error("Could not save address to profile");
                }
            }
        } else {
            if (!fullAddress) {
                alert("Please select a valid address.");
                return;
            }
        }

        try {
            if (intent === 'order') {
                const res = await fetch('http://localhost:5000/api/orders', {
                    method: 'POST',
                    headers,
                    body: JSON.stringify({
                        kitchenId: kitchenData.kitchenId,
                        items: [{
                            menuItem: kitchenData.selectedItem._id,
                            name: kitchenData.selectedItem.name,
                            quantity: 1,
                            price: kitchenData.selectedItem.price
                        }],
                        deliveryDate: startDate,
                        address: fullAddress,
                        totalAmount: kitchenData.selectedItem.price
                    })
                });

                if (res.ok) {
                    navigate('/customer/order-confirmation', {
                        state: {
                            kitchenName: kitchenData.kitchenName,
                            planType: 'Single Order: ' + kitchenData.selectedItem.name,
                            startDate: startDate,
                            totalPaid: kitchenData.selectedItem.price,
                            paymentMethod: selectedPayment,
                            intent: 'order'
                        }
                    });
                } else {
                    const error = await res.json();
                    alert(error.message || 'Failed to complete order');
                }

            } else {
                const res = await fetch('http://localhost:5000/api/subscriptions', {
                    method: 'POST',
                    headers,
                    body: JSON.stringify({
                        kitchenId: kitchenData.kitchenId,
                        planType: selectedPlan,
                        startDate: startDate,
                        address: fullAddressString,
                        pricePaid: selectedPlanData?.price,
                        paymentMethod: selectedPayment
                    })
                });

                if (res.ok) {
                    const selectedPlanObj = plans.find(p => p.id === selectedPlan);
                    navigate('/customer/order-confirmation', {
                        state: {
                            kitchenName: kitchenData.kitchenName,
                            planType: selectedPlanObj ? selectedPlanObj.name : 'Subscription Plan',
                            startDate: startDate,
                            totalPaid: selectedPlanObj ? selectedPlanObj.price : 0,
                            paymentMethod: selectedPayment,
                            intent: 'subscription'
                        }
                    });
                } else {
                    const error = await res.json();
                    alert(error.message || 'Failed to complete subscription');
                }
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert('An error occurred during checkout.');
        }
    };

    // ── Step 1: Plan Selection ──────────────────────────────────────────────────
    const SingleItemStep = () => (
        <Box>
            <Typography variant="h6" fontWeight="bold" gutterBottom>Review Item</Typography>
            <Card sx={{ mb: 2, borderRadius: 3, border: '2px solid #E0E0E0' }}>
                <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                        <Typography fontWeight="bold" variant="h6">{kitchenData.selectedItem?.name}</Typography>
                        <Typography variant="body2" color="text.secondary">{kitchenData.kitchenName}</Typography>
                    </Box>
                    <Typography variant="h5" color="primary" fontWeight="bold">₹{kitchenData.selectedItem?.price}</Typography>
                </CardContent>
            </Card>
        </Box>
    );

    const PlanStep = () => (
        <Box>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
                Choose a Subscription Plan
            </Typography>
            <RadioGroup value={selectedPlan} onChange={(e) => setSelectedPlan(e.target.value)}>
                {plans.map((plan) => (
                    <Card
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan.id)}
                        sx={{
                            mb: 2,
                            borderRadius: 3,
                            border: '2px solid',
                            borderColor: selectedPlan === plan.id ? '#FF5722' : '#E0E0E0',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            bgcolor: selectedPlan === plan.id ? '#FFF3E0' : 'white',
                        }}
                    >
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <FormControlLabel
                                    value={plan.id}
                                    control={<Radio sx={{ '&.Mui-checked': { color: '#FF5722' } }} />}
                                    label={
                                        <Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <Typography fontWeight="bold">{plan.name}</Typography>
                                                {plan.popular && (
                                                    <Chip label="Popular" size="small" sx={{ bgcolor: '#FF5722', color: 'white', fontSize: '0.7rem' }} />
                                                )}
                                            </Box>
                                            <Typography variant="h5" fontWeight="bold" color="primary">
                                                ₹{plan.price}
                                                <Typography component="span" variant="body2" color="text.secondary">
                                                    /{plan.period}
                                                </Typography>
                                            </Typography>
                                        </Box>
                                    }
                                />
                            </Box>
                            <List dense sx={{ mt: 1, pl: 4 }}>
                                {plan.features.map((f, i) => (
                                    <ListItem key={i} sx={{ py: 0 }}>
                                        <ListItemText primary={`• ${f}`} primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }} />
                                    </ListItem>
                                ))}
                            </List>
                        </CardContent>
                    </Card>
                ))}
            </RadioGroup>
        </Box>
    );

    // ── Step 2: Address ─────────────────────────────────────────────────────────
    const AddressStep = () => (
        <Box>
            <TextField
                fullWidth
                label={intent === 'order' ? "Delivery Date" : "Start Date"}
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={{ mb: 3 }}
            />

            <Typography variant="h6" fontWeight="bold" gutterBottom>
                Select Delivery Address
            </Typography>
            <RadioGroup value={selectedAddress} onChange={(e) => setSelectedAddress(e.target.value)}>
                {savedAddresses.map((addr) => (
                    <Card
                        key={addr._id}
                        onClick={() => setSelectedAddress(addr._id)}
                        sx={{
                            mb: 2,
                            borderRadius: 3,
                            border: '2px solid',
                            borderColor: selectedAddress === addr._id ? '#FF5722' : '#E0E0E0',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            bgcolor: selectedAddress === addr._id ? '#FFF3E0' : 'white',
                        }}
                    >
                        <CardContent>
                            <FormControlLabel
                                value={addr._id}
                                control={<Radio sx={{ '&.Mui-checked': { color: '#FF5722' } }} />}
                                label={
                                    <Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <LocationOnIcon sx={{ color: '#FF5722', fontSize: 18 }} />
                                            <Typography fontWeight="bold">{addr.label || 'Saved Address'}</Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                            {addr.street}
                                        </Typography>
                                    </Box>
                                }
                            />
                        </CardContent>
                    </Card>
                ))}

                <Card
                    onClick={() => setSelectedAddress('new')}
                    sx={{
                        mb: 2, borderRadius: 3, border: '2px solid',
                        borderColor: selectedAddress === 'new' ? '#FF5722' : '#E0E0E0',
                        cursor: 'pointer', transition: 'all 0.2s',
                        bgcolor: selectedAddress === 'new' ? '#FFF3E0' : 'white',
                    }}
                >
                    <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <FormControlLabel
                            value="new"
                            control={<Radio sx={{ '&.Mui-checked': { color: '#FF5722' } }} />}
                            label={<Typography fontWeight="bold" color="primary">+ Add New Address</Typography>}
                        />
                    </CardContent>
                </Card>
            </RadioGroup>

            {selectedAddress === 'new' && (
                <Paper sx={{ p: 2, border: '1px solid #FF5722', borderRadius: 2, mt: 1 }}>
                    <Typography fontWeight="bold" gutterBottom>Enter New Address Details</Typography>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField 
                                fullWidth required 
                                label="House/Flat/Block No." 
                                value={customAddress.houseNumber} 
                                onChange={e => setCustomAddress({...customAddress, houseNumber: e.target.value})} 
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField 
                                fullWidth required 
                                label="Street/Area" 
                                value={customAddress.street} 
                                onChange={e => setCustomAddress({...customAddress, street: e.target.value})} 
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField 
                                fullWidth 
                                label="City" 
                                value={customAddress.city} 
                                onChange={e => setCustomAddress({...customAddress, city: e.target.value})} 
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField 
                                fullWidth 
                                label="Pincode" 
                                value={customAddress.pincode} 
                                onChange={e => setCustomAddress({...customAddress, pincode: e.target.value})} 
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <FormControlLabel
                                control={<Checkbox checked={saveToProfile} onChange={e => setSaveToProfile(e.target.checked)} sx={{ color: '#FF5722', '&.Mui-checked': { color: '#FF5722' } }} />}
                                label={<Typography variant="body2">Save this address to my profile for future orders</Typography>}
                            />
                        </Grid>
                    </Grid>
                </Paper>
            )}
        </Box>
    );

    // ── Step 3: Payment ─────────────────────────────────────────────────────────
    const PaymentStep = () => (
        <Box>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
                Select Payment Method
            </Typography>
            <RadioGroup value={selectedPayment} onChange={(e) => setSelectedPayment(e.target.value)}>
                {paymentMethods.map((method) => (
                    <Card
                        key={method.id}
                        onClick={() => setSelectedPayment(method.id)}
                        sx={{
                            mb: 2,
                            borderRadius: 3,
                            border: '2px solid',
                            borderColor: selectedPayment === method.id ? '#FF5722' : '#E0E0E0',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            bgcolor: selectedPayment === method.id ? '#FFF3E0' : 'white',
                        }}
                    >
                        <CardContent>
                            <FormControlLabel
                                value={method.id}
                                control={<Radio sx={{ '&.Mui-checked': { color: '#FF5722' } }} />}
                                label={
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Box sx={{ color: '#FF5722' }}>{method.icon}</Box>
                                        <Typography fontWeight="bold">{method.label}</Typography>
                                    </Box>
                                }
                            />
                        </CardContent>
                    </Card>
                ))}
            </RadioGroup>

            {selectedPayment === 'card' && (
                <Paper sx={{ p: 2, borderRadius: 3, mt: 1 }}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField fullWidth label="Card Number" placeholder="1234 5678 9012 3456" />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField fullWidth label="Expiry Date" placeholder="MM/YY" />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField fullWidth label="CVV" placeholder="123" />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField fullWidth label="Name on Card" />
                        </Grid>
                    </Grid>
                </Paper>
            )}

            {selectedPayment === 'upi' && (
                <Paper sx={{ p: 2, borderRadius: 3, mt: 1 }}>
                    <TextField fullWidth label="UPI ID" placeholder="yourname@paytm" />
                </Paper>
            )}
        </Box>
    );

    // ── Step 4: Review ──────────────────────────────────────────────────────────
    const ReviewStep = () => (
        <Box>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
                Review Your Order
            </Typography>

            {[
                { label: 'Kitchen', value: kitchenData.kitchenName },
                {
                    label: intent === 'order' ? 'Items' : 'Plan',
                    value: intent === 'order' ? kitchenData.selectedItem?.name : `${selectedPlanData?.name} – ₹${selectedPlanData?.price}/${selectedPlanData?.period}`
                },
                { label: intent === 'order' ? 'Delivery Date' : 'Start Date', value: new Date(startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) },
                { label: 'Delivery Address', value: fullAddress },
                { label: 'Payment Method', value: paymentMethods.find((p) => p.id === selectedPayment)?.label },
            ].map((row) => (
                <Box key={row.label} sx={{ mb: 2 }}>
                    <Typography variant="caption" color="text.secondary" fontWeight="bold">
                        {row.label}
                    </Typography>
                    <Typography variant="body1">{row.value}</Typography>
                    <Divider sx={{ mt: 1 }} />
                </Box>
            ))}

            {/* Total */}
            <Paper
                sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: '#FFF3E0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mt: 2,
                }}
            >
                <Typography variant="h6" fontWeight="bold">
                    Total Amount
                </Typography>
                <Typography variant="h5" fontWeight="bold" color="primary">
                    ₹{intent === 'order' ? kitchenData.selectedItem?.price : selectedPlanData?.price}
                </Typography>
            </Paper>
        </Box>
    );

    const stepContent = intent === 'order'
        ? [SingleItemStep(), AddressStep(), PaymentStep(), ReviewStep()]
        : [PlanStep(), AddressStep(), PaymentStep(), ReviewStep()];

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#F5F5F5', pb: 4 }}>
            {/* Header */}
            <Paper sx={{ borderRadius: 0, boxShadow: 1, position: 'sticky', top: 0, zIndex: 100 }}>
                <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => (activeStep === 0 ? navigate(-1) : handleBack())}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h6" fontWeight="bold">
                        Checkout
                    </Typography>
                </Box>

                {/* Stepper */}
                <Box sx={{ px: 2, pb: 2 }}>
                    <Stepper activeStep={activeStep} alternativeLabel>
                        {steps.map((label) => (
                            <Step key={label}>
                                <StepLabel
                                    sx={{
                                        '& .MuiStepLabel-label': { fontSize: '0.7rem' },
                                        '& .MuiStepIcon-root.Mui-active': { color: '#FF5722' },
                                        '& .MuiStepIcon-root.Mui-completed': { color: '#FF5722' },
                                    }}
                                >
                                    {label}
                                </StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                </Box>
            </Paper>

            <Container maxWidth="sm" sx={{ pt: 3 }}>
                <Paper sx={{ p: 3, borderRadius: 3, mb: 3 }}>
                    {stepContent[activeStep]}
                </Paper>

                {/* Navigation Buttons */}
                <Box sx={{ display: 'flex', gap: 2 }}>
                    {activeStep > 0 && (
                        <Button
                            variant="outlined"
                            fullWidth
                            onClick={handleBack}
                            sx={{ borderRadius: 2, borderColor: '#FF5722', color: '#FF5722', py: 1.5 }}
                        >
                            Back
                        </Button>
                    )}
                    <Button
                        variant="contained"
                        fullWidth
                        onClick={activeStep === steps.length - 1 ? handleConfirm : handleNext}
                        sx={{
                            bgcolor: '#FF5722',
                            '&:hover': { bgcolor: '#E64A19' },
                            borderRadius: 2,
                            py: 1.5,
                            fontWeight: 'bold',
                            fontSize: '1rem',
                        }}
                    >
                        {activeStep === steps.length - 1 ? 'Confirm & Pay' : 'Continue'}
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default Checkout;
