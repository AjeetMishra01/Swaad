import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    TextField,
    Button,
    IconButton,
    Grid,
    Card,
    CardContent,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import ChatIcon from '@mui/icons-material/Chat';
import { useNavigate } from 'react-router-dom';

const HelpSupport = () => {
    const navigate = useNavigate();
    const [expanded, setExpanded] = useState(false);

    const faqs = [
        {
            question: 'How do I subscribe to a kitchen?',
            answer: 'Browse kitchens, select your preferred kitchen, choose a subscription plan, and complete the payment. Your subscription will start from the selected date.',
        },
        {
            question: 'Can I customize my weekly meals?',
            answer: 'Yes! Go to "Weekly Meal Customization" from your dashboard or subscription page. You can select different dishes for each day of the week.',
        },
        {
            question: 'How do I change my delivery address?',
            answer: 'Go to Profile → Addresses tab. You can add, edit, or delete addresses. Set your preferred address as default for deliveries.',
        },
        {
            question: 'What payment methods are accepted?',
            answer: 'We accept Credit/Debit cards, UPI, Net Banking, and popular digital wallets like Paytm, PhonePe, and Google Pay.',
        },
        {
            question: 'Can I pause my subscription?',
            answer: 'Yes, you can pause your subscription from the "Manage Subscription" page. Select the dates you want to pause and provide a reason.',
        },
        {
            question: 'How do I cancel my subscription?',
            answer: 'Go to Active Subscriptions, select the subscription you want to cancel, and click "Cancel Subscription". Refunds will be processed as per our policy.',
        },
        {
            question: 'What if I have dietary restrictions?',
            answer: 'You can set your dietary preferences in Profile → Preferences. Kitchens will be filtered based on your preferences, and you can add allergies too.',
        },
        {
            question: 'How do I track my order?',
            answer: 'Go to Order History to see all your past and upcoming orders. You\'ll receive notifications about order status updates.',
        },
    ];

    const contactMethods = [
        {
            icon: <EmailIcon sx={{ fontSize: 40 }} />,
            title: 'Email Support',
            description: 'support@swaad.com',
            action: 'Send Email',
            color: '#2196F3',
        },
        {
            icon: <PhoneIcon sx={{ fontSize: 40 }} />,
            title: 'Phone Support',
            description: '+91 98765 43210',
            action: 'Call Now',
            color: '#4CAF50',
        },
        {
            icon: <ChatIcon sx={{ fontSize: 40 }} />,
            title: 'Live Chat',
            description: 'Available 9 AM - 9 PM',
            action: 'Start Chat',
            color: '#FF5722',
        },
    ];

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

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
                    <HelpOutlineIcon sx={{ color: '#FF5722' }} />
                    <Typography variant="h6" fontWeight="bold">
                        Help & Support
                    </Typography>
                </Box>
            </Paper>

            <Container maxWidth="md" sx={{ pt: 3 }}>
                {/* Contact Methods */}
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                    Contact Us
                </Typography>
                <Grid container spacing={2} sx={{ mb: 4 }}>
                    {contactMethods.map((method, index) => (
                        <Grid item xs={12} md={4} key={index}>
                            <Card
                                sx={{
                                    borderRadius: 3,
                                    textAlign: 'center',
                                    transition: 'transform 0.2s',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
                                    },
                                }}
                            >
                                <CardContent>
                                    <Box
                                        sx={{
                                            color: method.color,
                                            mb: 2,
                                        }}
                                    >
                                        {method.icon}
                                    </Box>
                                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                                        {method.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                        {method.description}
                                    </Typography>
                                    <Button
                                        variant="outlined"
                                        size="small"
                                        sx={{
                                            borderColor: method.color,
                                            color: method.color,
                                            '&:hover': {
                                                borderColor: method.color,
                                                bgcolor: `${method.color}15`,
                                            },
                                        }}
                                    >
                                        {method.action}
                                    </Button>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {/* FAQs */}
                <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ mt: 4 }}>
                    Frequently Asked Questions
                </Typography>
                <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
                    {faqs.map((faq, index) => (
                        <Accordion
                            key={index}
                            expanded={expanded === `panel${index}`}
                            onChange={handleChange(`panel${index}`)}
                            sx={{
                                '&:before': {
                                    display: 'none',
                                },
                                boxShadow: 'none',
                                borderBottom: index < faqs.length - 1 ? 1 : 0,
                                borderColor: 'divider',
                            }}
                        >
                            <AccordionSummary
                                expandIcon={<ExpandMoreIcon />}
                                sx={{
                                    '&:hover': {
                                        bgcolor: '#F5F5F5',
                                    },
                                }}
                            >
                                <Typography fontWeight="600">{faq.question}</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <Typography color="text.secondary">{faq.answer}</Typography>
                            </AccordionDetails>
                        </Accordion>
                    ))}
                </Paper>

                {/* Contact Form */}
                <Paper sx={{ p: 3, borderRadius: 3, mt: 4 }}>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        Still need help? Send us a message
                    </Typography>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="Name" />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField fullWidth label="Email" type="email" />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField fullWidth label="Subject" />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Message"
                                multiline
                                rows={4}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <Button
                                variant="contained"
                                fullWidth
                                sx={{
                                    bgcolor: '#FF5722',
                                    '&:hover': { bgcolor: '#E64A19' },
                                    py: 1.5,
                                }}
                            >
                                Send Message
                            </Button>
                        </Grid>
                    </Grid>
                </Paper>
            </Container>
        </Box>
    );
};

export default HelpSupport;
