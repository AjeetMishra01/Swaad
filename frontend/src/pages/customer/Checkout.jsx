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
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useNavigate, useLocation } from 'react-router-dom';

const steps = ['Select Plan', 'Delivery Address', 'Payment', 'Review & Confirm'];

const Checkout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const kitchenData = location.state || {
        kitchenName: "Mom's Kitchen",
        kitchenId: 1,
    };

    const [activeStep, setActiveStep] = useState(0);
    const [selectedPlan, setSelectedPlan] = useState('monthly');
    const [selectedAddress, setSelectedAddress] = useState('home');
    const [selectedPayment, setSelectedPayment] = useState('card');
    const [startDate, setStartDate] = useState('2024-10-26');

    const plans = [
        {
            id: 'weekly',
            name: 'Weekly Plan',
            price: 800,
            period: 'week',
            features: ['Mon–Sat Lunch', '2 Rotis, Dal, Sabzi, Rice', 'Rotational Menu'],
        },
        {
            id: 'monthly',
            name: 'Monthly Plan',
            price: 2800,
            period: 'month',
            features: ['Mon–Sat Lunch', '3 Rotis, Dal, Two Sabzis, Rice, Salad', 'Dessert on Fridays'],
            popular: true,
        },
    ];

    const addresses = [
        { id: 'home', label: 'Home', detail: 'Flat 204, Building A, Sector 4, Rohini, New Delhi – 110085' },
        { id: 'office', label: 'Office', detail: 'Tower B, 5th Floor, Cyber City, Gurugram – 122002' },
    ];

    const paymentMethods = [
        { id: 'card', label: 'Credit / Debit Card', icon: <CreditCardIcon /> },
        { id: 'upi', label: 'UPI', icon: <PhoneAndroidIcon /> },
        { id: 'netbanking', label: 'Net Banking', icon: <AccountBalanceIcon /> },
    ];

    const selectedPlanData = plans.find((p) => p.id === selectedPlan);
    const selectedAddressData = addresses.find((a) => a.id === selectedAddress);

    const handleNext = () => setActiveStep((prev) => prev + 1);
    const handleBack = () => setActiveStep((prev) => prev - 1);

    const handleConfirm = () => {
        navigate('/customer/order-confirmation', {
            state: {
                kitchenName: kitchenData.kitchenName,
                planType: selectedPlanData?.name,
                startDate: new Date(startDate).toLocaleDateString('en-IN', {
                    day: 'numeric', month: 'long', year: 'numeric',
                }),
                totalPaid: selectedPlanData?.price,
                paymentMethod: paymentMethods.find((p) => p.id === selectedPayment)?.label,
                weeklySchedule: {
                    Mon: 'Veg Thali + Side',
                    Tue: 'Chicken Curry + Rice',
                    Wed: 'Rajma Chawal',
                    Thu: 'Dal Makhani + Roti',
                    Fri: 'Fish Fry + Pulao',
                    Sat: 'Special Brunch',
                    Sun: 'No Service',
                },
            },
        });
    };

    // ── Step 1: Plan Selection ──────────────────────────────────────────────────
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

            <TextField
                fullWidth
                label="Start Date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={{ mt: 1 }}
            />
        </Box>
    );

    // ── Step 2: Address ─────────────────────────────────────────────────────────
    const AddressStep = () => (
        <Box>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
                Select Delivery Address
            </Typography>
            <RadioGroup value={selectedAddress} onChange={(e) => setSelectedAddress(e.target.value)}>
                {addresses.map((addr) => (
                    <Card
                        key={addr.id}
                        onClick={() => setSelectedAddress(addr.id)}
                        sx={{
                            mb: 2,
                            borderRadius: 3,
                            border: '2px solid',
                            borderColor: selectedAddress === addr.id ? '#FF5722' : '#E0E0E0',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            bgcolor: selectedAddress === addr.id ? '#FFF3E0' : 'white',
                        }}
                    >
                        <CardContent>
                            <FormControlLabel
                                value={addr.id}
                                control={<Radio sx={{ '&.Mui-checked': { color: '#FF5722' } }} />}
                                label={
                                    <Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <LocationOnIcon sx={{ color: '#FF5722', fontSize: 18 }} />
                                            <Typography fontWeight="bold">{addr.label}</Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                            {addr.detail}
                                        </Typography>
                                    </Box>
                                }
                            />
                        </CardContent>
                    </Card>
                ))}
            </RadioGroup>
            <Button variant="outlined" fullWidth sx={{ borderRadius: 2, borderColor: '#FF5722', color: '#FF5722' }}>
                + Add New Address
            </Button>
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
                { label: 'Plan', value: `${selectedPlanData?.name} – ₹${selectedPlanData?.price}/${selectedPlanData?.period}` },
                { label: 'Start Date', value: new Date(startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) },
                { label: 'Delivery Address', value: selectedAddressData?.detail },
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
                    ₹{selectedPlanData?.price}
                </Typography>
            </Paper>
        </Box>
    );

    const stepContent = [<PlanStep />, <AddressStep />, <PaymentStep />, <ReviewStep />];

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
