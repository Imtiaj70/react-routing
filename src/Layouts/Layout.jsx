import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../Component/Footer';
import Navber from '../Component/Navber';

const Layout = () => {
    return (
        <div>
             <Navber/>
           <main className="min-h-[calc(100vh-285px)]">
            
            <Outlet/>
           </main>
           <Footer/>
        </div>
    );
};

export default Layout;