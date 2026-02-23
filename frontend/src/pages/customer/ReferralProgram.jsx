import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    Button,
    IconButton,
    Card,
    CardContent,
    Grid,
    Divider,
    List,
    ListItem,
    ListItemText,
    Chip,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ShareIcon from '@mui/icons-material/Share';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import EmailIcon from '@mui/icons-material/Email';
import { useNavigate } from 'react-router-dom';

const ReferralProgram = () => {
    const navigate = useNavigate();
    const [copied, setCopied] = useState(false);

    const referralCode = 'SURAJ2024';
    const referralLink = `https://swaad.com/signup?ref=${referralCode}`;
    const totalReferrals = 5;
    const totalEarnings = 500;

    const handleCopy = () => {
        navigator.clipboard.writeText(referralLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const shareButtons = [
        {
            name: 'WhatsApp',
            icon: <WhatsAppIcon />,
            color: '#25D366',
            link: `https://wa.me/?text=Join Swaad and get delicious home-cooked meals! Use my referral code: ${referralCode} - ${referralLink}`,
        },
        {
            name: 'Facebook',
            icon: <FacebookIcon />,
            color: '#1877F2',
            link: `https://www.facebook.com/sharer/sharer.php?u=${referralLink}`,
        },
        {
            name: 'Twitter',
            icon: <TwitterIcon />,
            color: '#1DA1F2',
            link: `https://twitter.com/intent/tweet?text=Join Swaad and get delicious home-cooked meals! Use my code: ${referralCode}&url=${referralLink}`,
        },
        {
            name: 'Email',
            icon: <EmailIcon />,
            color: '#EA4335',
            link: `mailto:?subject=Join Swaad&body=Join Swaad and get delicious home-cooked meals! Use my referral code: ${referralCode} - ${referralLink}`,
        },
    ];

    const referralHistory = [
        { name: 'Rahul Kumar', date: '15 Jan 2024', reward: '₹100', status: 'Completed' },
        { name: 'Priya Sharma', date: '10 Jan 2024', reward: '₹100', status: 'Completed' },
        { name: 'Amit Patel', date: '5 Jan 2024', reward: '₹100', status: 'Completed' },
        { name: 'Neha Singh', date: '2 Jan 2024', reward: '₹100', status: 'Pending' },
        { name: 'Vikram Rao', date: '28 Dec 2023', reward: '₹100', status: 'Completed' },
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
                    <CardGiftcardIcon sx={{ color: '#FF5722' }} />
                    <Typography variant="h6" fontWeight="bold">
                        Refer & Earn
                    </Typography>
                </Box>
            </Paper>

            <Container maxWidth="md" sx={{ pt: 3 }}>
                {/* Earnings Summary */}
                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={6}>
                        <Card
                            sx={{
                                borderRadius: 3,
                                background: 'linear-gradient(135deg, #FF5722 0%, #FF8A65 100%)',
                                color: 'white',
                            }}
                        >
                            <CardContent>
                                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                                    Total Referrals
                                </Typography>
                                <Typography variant="h3" fontWeight="bold">
                                    {totalReferrals}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={6}>
                        <Card
                            sx={{
                                borderRadius: 3,
                                background: 'linear-gradient(135deg, #4CAF50 0%, #81C784 100%)',
                                color: 'white',
                            }}
                        >
                            <CardContent>
                                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                                    Total Earnings
                                </Typography>
                                <Typography variant="h3" fontWeight="bold">
                                    ₹{totalEarnings}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Referral Code Card */}
                <Paper sx={{ p: 3, borderRadius: 3, mb: 3 }}>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        Your Referral Code
                    </Typography>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            p: 2,
                            bgcolor: '#FFF3E0',
                            borderRadius: 2,
                            mb: 2,
                        }}
                    >
                        <Typography
                            variant="h4"
                            fontWeight="bold"
                            sx={{ flex: 1, color: '#FF5722', letterSpacing: 2 }}
                        >
                            {referralCode}
                        </Typography>
                        <Button
                            variant="contained"
                            startIcon={<ContentCopyIcon />}
                            onClick={handleCopy}
                            sx={{
                                bgcolor: '#FF5722',
                                '&:hover': { bgcolor: '#E64A19' },
                            }}
                        >
                            {copied ? 'Copied!' : 'Copy'}
                        </Button>
                    </Box>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Share your referral link:
                    </Typography>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            p: 1.5,
                            bgcolor: '#F5F5F5',
                            borderRadius: 2,
                            mb: 3,
                        }}
                    >
                        <Typography
                            variant="body2"
                            sx={{
                                flex: 1,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {referralLink}
                        </Typography>
                        <IconButton size="small" onClick={handleCopy}>
                            <ContentCopyIcon fontSize="small" />
                        </IconButton>
                    </Box>

                    <Typography variant="body2" fontWeight="600" gutterBottom>
                        Share via:
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                        {shareButtons.map((button) => (
                            <Button
                                key={button.name}
                                variant="outlined"
                                startIcon={button.icon}
                                onClick={() => window.open(button.link, '_blank')}
                                sx={{
                                    borderColor: button.color,
                                    color: button.color,
                                    '&:hover': {
                                        borderColor: button.color,
                                        bgcolor: `${button.color}15`,
                                    },
                                }}
                            >
                                {button.name}
                            </Button>
                        ))}
                    </Box>
                </Paper>

                {/* How It Works */}
                <Paper sx={{ p: 3, borderRadius: 3, mb: 3 }}>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        How It Works
                    </Typography>
                    <List>
                        <ListItem>
                            <ListItemText
                                primary="1. Share your referral code"
                                secondary="Send your unique code to friends and family"
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemText
                                primary="2. They sign up and subscribe"
                                secondary="Your friend gets ₹50 off on their first order"
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemText
                                primary="3. You earn rewards"
                                secondary="Get ₹100 credited to your wallet for each successful referral"
                            />
                        </ListItem>
                    </List>
                </Paper>

                {/* Referral History */}
                <Paper sx={{ p: 3, borderRadius: 3 }}>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        Referral History
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    <List sx={{ p: 0 }}>
                        {referralHistory.map((referral, index) => (
                            <React.Fragment key={index}>
                                <ListItem sx={{ px: 0 }}>
                                    <ListItemText
                                        primary={referral.name}
                                        secondary={referral.date}
                                    />
                                    <Box sx={{ textAlign: 'right' }}>
                                        <Typography variant="body1" fontWeight="bold" color="primary">
                                            {referral.reward}
                                        </Typography>
                                        <Chip
                                            label={referral.status}
                                            size="small"
                                            color={referral.status === 'Completed' ? 'success' : 'warning'}
                                            sx={{ mt: 0.5 }}
                                        />
                                    </Box>
                                </ListItem>
                                {index < referralHistory.length - 1 && <Divider />}
                            </React.Fragment>
                        ))}
                    </List>
                </Paper>
            </Container>
        </Box>
    );
};

export default ReferralProgram;
