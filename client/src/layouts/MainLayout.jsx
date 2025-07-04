import React, { useRef, useEffect, useState } from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
    const headerRef = useRef(null);
    const [headerHeight, setHeaderHeight] = useState(112);

    useEffect(() => {
        if (headerRef.current) {
            setHeaderHeight(headerRef.current.offsetHeight);
        }
    }, []);

    return (
        <div className="flex flex-col min-h-screen">
            <Header ref={headerRef} />
            <main style={{ paddingTop: `${headerHeight}px` }} className="flex-grow bg-[#0f0f0f] text-white">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
