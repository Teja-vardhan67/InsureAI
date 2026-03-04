import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { VerifyEmail } from './pages/VerifyEmail';
import { ForgotPassword } from './pages/ForgotPassword';
import { ResetPassword } from './pages/ResetPassword';
import { Register } from './pages/Register';
import { Contact } from './pages/Contact';

// Protected Routes
import { AgentDashboard } from './pages/dashboard/AgentDashboard';
import { AdminDashboard } from './pages/dashboard/AdminDashboard';
import { AppointmentBooking } from './pages/AppointmentBooking';
import { CustomerDashboard } from './pages/dashboard/CustomerDashboard';

// Placeholder Pages
const Features = () => <div className="pt-24 container mx-auto px-4"><h1 className="text-3xl font-bold">Features</h1></div>;
const About = () => <div className="pt-24 container mx-auto px-4"><h1 className="text-3xl font-bold">About Us</h1></div>;

import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/features" element={<Features />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/verify" element={<VerifyEmail />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Protected Routes */}
              <Route path="/dashboard" element={<CustomerDashboard />} />
              <Route path="/dashboard/agent" element={<AgentDashboard />} />
              <Route path="/dashboard/admin" element={<AdminDashboard />} />
              <Route path="/book-appointment" element={<AppointmentBooking />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
