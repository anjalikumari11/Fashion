// src/components/DashboardNavbar.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { faBarChart, faBars, faEllipsisVertical, faHandDots, faHome, faPoop, faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

function DashboardNavbar() {
    const navigate = useNavigate();

    const handleHome = () => {
        navigate('/');
    };

    return (
        <div className='bg-primary d-flex justify-content-between align-items-center text-light px-4' style={{ height: "70px", width: "100%" }}>
            <h5 className="mb-0">DASHBOARD</h5>

            <div className='d-flex gap-4'>
                <FontAwesomeIcon icon={faSearch} className="nav-icon" />
                <FontAwesomeIcon icon={faHome} onClick={handleHome} className="nav-icon" />
                <FontAwesomeIcon icon={faEllipsisVertical} className="nav-icon" />
            </div>
        </div>
    );
}

export default DashboardNavbar;
