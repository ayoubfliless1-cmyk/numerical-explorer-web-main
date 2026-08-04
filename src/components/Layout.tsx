
import React from 'react';
import { Outlet } from 'react-router-dom';
import { AppSidebar } from './AppSidebar';

export const Layout = () => {
  return (
    <div className="min-h-screen flex bg-gray-50/50 dark:bg-gray-900/50">
      <AppSidebar />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};
