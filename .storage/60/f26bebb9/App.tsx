import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import DesktopHeader from './components/DesktopHeader';
import Home from './pages/Home';
import Explore from './pages/Explore';
import VendorProfile from './pages/VendorProfile';
import BookingFlow from './pages/BookingFlow';
import Dashboard from './pages/Dashboard';
import Messages from './pages/Messages';
import VendorOnboarding from './pages/VendorOnboarding';
import ClientRegistration from './pages/ClientRegistration';
import ClientDashboard from './pages/ClientDashboard';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-background">
          <Routes>
            {/* Admin Route - No header, completely separate */}
            <Route path="/admin/*" element={<AdminDashboard />} />
            
            {/* Public Routes with Header */}
            <Route path="/*" element={
              <>
                <DesktopHeader />
                <main className="container mx-auto px-4 py-6">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/explore" element={<Explore />} />
                    <Route path="/vendor/:id" element={<VendorProfile />} />
                    <Route path="/booking/:vendorId" element={<BookingFlow />} />
                    <Route path="/bookings" element={<Dashboard />} />
                    <Route path="/vendor-dashboard" element={<Dashboard />} />
                    <Route path="/messages" element={<Messages />} />
                    <Route path="/vendor-onboarding" element={<VendorOnboarding />} />
                    <Route path="/client-registration" element={<ClientRegistration />} />
                    <Route path="/client-dashboard/:clientId" element={<ClientDashboard />} />
                  </Routes>
                </main>
              </>
            } />
          </Routes>
          <Toaster position="top-right" />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;