import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';

// Marketing / Public Pages
import Landing from './pages/public/Landing';
import About from './pages/public/About';
import Features from './pages/public/Features';
import Pricing from './pages/public/Pricing';
import Compare from './pages/public/Compare';
import Team from './pages/public/Team';
import Testimonials from './pages/public/Testimonials';
import Events from './pages/public/Events';
import Press from './pages/public/Press';
import Careers from './pages/public/Careers';
import Affiliate from './pages/public/Affiliate';
import Waitlist from './pages/public/Waitlist';
import ComingSoon from './pages/public/ComingSoon';
import Faq from './pages/public/Faq';
import Contact from './pages/public/Contact';
import NotFound from './pages/public/NotFound';

// Legal Pages
import Privacy from './pages/legal/Privacy';
import Security from './pages/legal/Security';

// App / Account Pages
import Login from './pages/app/Login';
import Signup from './pages/app/Signup';
import Dashboard from './pages/app/Dashboard';
import StudentDashboard from './pages/app/StudentDashboard';
import AdminDashboard from './pages/app/AdminDashboard';
import Billing from './pages/app/Billing';
import Status from './pages/app/Status';
import Cart from './pages/app/Cart';
import Search from './pages/app/Search';
import BlogList from './pages/app/BlogList';
import BlogPost from './pages/app/BlogPost';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Marketing / Public Routes (1-17 + 28) */}
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/team" element={<Team />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/events" element={<Events />} />
        <Route path="/press" element={<Press />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/affiliate" element={<Affiliate />} />
        <Route path="/waitlist" element={<Waitlist />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact" element={<Contact />} />

        {/* Legal Routes */}
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/security" element={<Security />} />

        {/* Account / App Routes (18-27) */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/student" element={<StudentDashboard />} />
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/status" element={<Status />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/search" element={<Search />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPost />} />

        {/* 404 Catch-All */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
