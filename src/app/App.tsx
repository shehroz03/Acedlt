import React, { useState } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { UserProvider } from './context/UserContext';
import { Toaster } from './components/ui/sonner';

// Main App Component
export default function App() {
  return (
    <UserProvider>
      <RouterProvider router={router} />
      <Toaster position="top-center" richColors />
    </UserProvider>
  );
}