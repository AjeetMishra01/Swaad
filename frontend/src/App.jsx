import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Typography, Container, Box } from '@mui/material';

const NotFound = () => <Typography variant="h4" sx={{ p: 5 }}>404 - Page Not Found</Typography>;

import { AuthProvider } from './context/AuthContext';
import Layout from './components/common/Layout';
import Landing from './pages/Landing'; // We'll create this
import Login from './pages/auth/Login'; // We'll create this
import Signup from './pages/auth/Signup';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import BrowseKitchens from './pages/customer/BrowseKitchens';
import KitchenDetails from './pages/customer/KitchenDetails';
import ActiveSubscriptions from './pages/customer/ActiveSubscriptions';
import WeeklyMealCustomization from './pages/customer/WeeklyMealCustomization';
import OrderConfirmation from './pages/customer/OrderConfirmation';
import OrderHistory from './pages/customer/OrderHistory';
import CustomerProfile from './pages/customer/CustomerProfile';
import SavedKitchens from './pages/customer/SavedKitchens';
import Notifications from './pages/customer/Notifications';
import HelpSupport from './pages/customer/HelpSupport';
import ReferralProgram from './pages/customer/ReferralProgram';
import Checkout from './pages/customer/Checkout';
import MenuManager from './pages/maker/MenuManager';
import MakerDashboard from './pages/maker/MakerDashboard';
import MakerOrders from './pages/maker/MakerOrders';
import DeliveryDashboard from './pages/delivery/DeliveryDashboard';

function App() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <Router>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Customer Routes */}
            <Route path="/customer/dashboard" element={<CustomerDashboard />} />
            <Route path="/customer/browse" element={<BrowseKitchens />} />
            <Route path="/customer/kitchen/:id" element={<KitchenDetails />} />
            <Route path="/customer/subscriptions" element={<ActiveSubscriptions />} />
            <Route path="/customer/meals/customize" element={<WeeklyMealCustomization />} />
            <Route path="/customer/checkout" element={<Checkout />} />
            <Route path="/customer/order-confirmation" element={<OrderConfirmation />} />
            <Route path="/customer/history" element={<OrderHistory />} />
            <Route path="/customer/profile" element={<CustomerProfile />} />
            <Route path="/customer/saved" element={<SavedKitchens />} />
            <Route path="/customer/notifications" element={<Notifications />} />
            <Route path="/customer/help" element={<HelpSupport />} />
            <Route path="/customer/referral" element={<ReferralProgram />} />

            {/* Maker Routes */}
            <Route path="/maker/dashboard" element={<MakerDashboard />} />
            <Route path="/maker/menu" element={<MenuManager />} />
            <Route path="/maker/orders" element={<MakerOrders />} />
            <Route path="/maker/subscribers" element={<MakerOrders />} />

            {/* Delivery Routes */}
            <Route path="/delivery/dashboard" element={<DeliveryDashboard />} />
            <Route path="/delivery/history" element={<Typography>Delivery History</Typography>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </AuthProvider>
    </Router>
  );
}

export default App;
