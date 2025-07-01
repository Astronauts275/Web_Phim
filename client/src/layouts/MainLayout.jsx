import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import { Outlet } from 'react-router-dom'; // <<< QUAN TRỌNG: Import Outlet

// Bỏ prop {children} đi, chúng ta không dùng nó nữa
const MainLayout = () => {
  return (
    <div className="w-screen min-h-screen overflow-x-hidden bg-black text-white">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainLayout;
