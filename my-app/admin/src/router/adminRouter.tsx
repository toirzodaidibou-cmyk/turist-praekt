import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import AdminLayout from '../layout/AdminLayout';
import Dashboard from '../pages/Dashboard';
import Login from '../pages/Login';
import PlacesList from '../pages/PlacesList';
import AddPlace from '../pages/AddPlace';
import EditPlace from '../pages/EditPlace';
import HomeManagement from '../pages/HomeManagement';
import Messages from '../pages/Messages';

// Simple auth guard
const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

export const adminRouter = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: (
      <RequireAuth>
        <AdminLayout />
      </RequireAuth>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'home-page',
        element: <HomeManagement />,
      },
      {
        path: 'places',
        element: <PlacesList />,
      },
      {
        path: 'add-place',
        element: <AddPlace />,
      },
      {
        path: 'edit-place/:id',
        element: <EditPlace />,
      },
      {
        path: 'messages',
        element: <Messages />,
      },
    ],
  },
]);
