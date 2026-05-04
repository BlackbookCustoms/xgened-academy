import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from '@/contexts/AuthContext';
import { HubAuthProvider } from '@/contexts/HubAuthContext';
import { CartProvider } from '@/hooks/useCart';
import { useTracker } from '@/hooks/useTracker';
import AdminProtectedRoute from '@/components/AdminProtectedRoute';

// Mount inside <Router> so useLocation works; renders nothing.
const Tracker = () => { useTracker(); return null; };

import HomePage from '@/pages/HomePage';
import ApplyPage from '@/pages/ApplyPage';
import LoginPage from '@/pages/LoginPage';
import Store from '@/pages/Store';
import ProductDetailPage from '@/pages/ProductDetailPage';
import SuccessPage from '@/pages/SuccessPage';
import NewsListPage from '@/pages/NewsListPage';
import NewsDetailPage from '@/pages/NewsDetailPage';
import StatusCheckPage from '@/pages/StatusCheckPage';

import AdminLoginPage from '@/pages/AdminLoginPage';
import AdminDashboard from '@/pages/AdminDashboard';

import HubHomePage from '@/pages/hub/HomePage';
import HubSubscriptionPlansPage from '@/pages/hub/SubscriptionPlansPage';

import QrLandingPage from '@/pages/QrLandingPage';
import AseLandingPage from '@/pages/AseLandingPage';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Tracker />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/apply" element={<ApplyPage />} />
            <Route path="/check-status" element={<StatusCheckPage />} />
            <Route path="/store" element={<Store />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/news" element={<NewsListPage />} />
            <Route path="/news/:id" element={<NewsDetailPage />} />
            <Route path="/login" element={<LoginPage />} />

            <Route path="/admin-login" element={<AdminLoginPage />} />
            <Route
              path="/admin-dashboard"
              element={
                <AdminProtectedRoute>
                  <AdminDashboard />
                </AdminProtectedRoute>
              }
            />

            <Route path="/hub" element={<HubAuthProvider><HubHomePage /></HubAuthProvider>} />
            <Route path="/hub/subscription-plans" element={<HubAuthProvider><HubSubscriptionPlansPage /></HubAuthProvider>} />

            <Route path="/qr" element={<QrLandingPage />} />
            <Route path="/ase" element={<AseLandingPage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toaster />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
