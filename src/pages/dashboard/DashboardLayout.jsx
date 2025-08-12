import React from 'react';
import DashboardNavbar from './DashboardNavbar';
import Sidebar from '../sidebar/Sidebar';

function DashboardLayout({ children }) {
    return (
        <div className="d-flex">
          
          <Sidebar/>

            <div className="flex-grow-1 d-flex flex-column">
                <DashboardNavbar />

                <div className="p-4 bg-light" style={{ minHeight: 'calc(100vh - 70px)' }}>
                    {children}
                </div>
            </div>
        </div>
    );
}

export default DashboardLayout;
