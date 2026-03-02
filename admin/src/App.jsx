import React from "react";
import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAdminAuth } from './context/AdminAuthContext';
import AdminLayout from './components/AdminLayout/AdminLayout';

const AdminLogin  = lazy(() => import('./pages/AdminLogin/AdminLogin'));
const Dashboard   = lazy(() => import('./pages/Dashboard/Dashboard'));
const Users       = lazy(() => import('./pages/Users/Users'));
const Blogs       = lazy(() => import('./pages/Blogs/Blogs'));
const Categories  = lazy(() => import('./pages/Categories/Categories'));
const Pages       = lazy(() => import('./pages/Pages/Pages'));
const Castes      = lazy(() => import('./pages/Castes/Castes'));
const Countries   = lazy(() => import('./pages/Countries/Countries'));
const Enquiries   = lazy(() => import('./pages/Enquiries/Enquiries'));

function ProtectedRoute({ children }) {
  const { admin } = useAdminAuth();
  return admin ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>}>
      <Routes>
        <Route path="/login" element={<AdminLogin />} />
        <Route path="/" element={
          <ProtectedRoute><AdminLayout /></ProtectedRoute>
        }>
          <Route index              element={<Dashboard />} />
          <Route path="users"       element={<Users />} />
          <Route path="blogs"       element={<Blogs />} />
          <Route path="categories"  element={<Categories />} />
          <Route path="pages"       element={<Pages />} />
          <Route path="castes"      element={<Castes />} />
          <Route path="countries"   element={<Countries />} />
          <Route path="enquiries"   element={<Enquiries />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
