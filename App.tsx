
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ThemeProvider } from './components/ThemeProvider';
import { MainLayout } from './components/MainLayout';
import { Home } from './components/Home';
import { About } from './components/About';
import { DoctorsList } from './components/DoctorsList';
import { BookingPage } from './components/BookingPage';
import { BlogList } from './components/BlogList';
import { ServicesPage } from './components/ServicesPage';
import { Contact } from './components/Contact';
import { LoginPage } from './components/LoginPage';
import { AdminDashboard } from './components/AdminDashboard';
import { ProtectedAdminRoute } from './components/ProtectedAdminRoute';

export default function App() {
  return (
    <AppProvider>
      <ThemeProvider>
        <Router>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/doctors" element={<DoctorsList />} />
              <Route path="/booking" element={<BookingPage />} />
              <Route path="/blog" element={<BlogList />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<LoginPage />} />
              <Route 
                path="/admin" 
                element={
                  <ProtectedAdminRoute>
                    <AdminDashboard />
                  </ProtectedAdminRoute>
                } 
              />
            </Routes>
          </MainLayout>
        </Router>
      </ThemeProvider>
    </AppProvider>
  );
}
