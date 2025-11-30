// client/src/AppContent.jsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Layout Components
import Layout from './components/Layout/Layout';
import AdminLayout from './components/Layout/AdminLayout';

// Pages
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import CustomProject from './pages/CustomProject';
import HowToUse from './pages/HowToUse';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProjects from './pages/admin/Projects';
import AdminUsers from './pages/admin/Users';
import AdminRequests from './pages/admin/Requests';

// Protected Route Component
import ProtectedRoute from './components/ProtectedRoute';

function AppContent() {
  return (
    <Router>
      <div className="App">
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 5000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
        
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:slug" element={<ProjectDetails />} />
            <Route path="custom-project" element={<CustomProject />} />
            <Route path="how-to-use" element={<HowToUse />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </Route>

          {/* User Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={['user', 'admin', 'developer']}>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
          </Route>

          {/* Admin Protected Routes */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="requests" element={<AdminRequests />} />
          </Route>

          {/* 404 Route */}
          <Route path="*" element={
            <Layout>
              <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <h1 className="text-6xl font-bold text-gray-800 dark:text-white">404</h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 mt-4">Page not found</p>
                <a href="/" className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                  Go Home
                </a>
              </div>
            </Layout>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default AppContent;