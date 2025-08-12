import React, { useState } from 'react';
import profile from '/assets/admin/profile.jpg';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';

function Sidebar() {
    const navigate = useNavigate();
    const admin = JSON.parse(localStorage.getItem("user"));
    const user = admin?.[0];

    const handleLogout = () => {
        localStorage.removeItem("currentUser");
        navigate("/login");
    };

    const [showSidebar, setShowSidebar] = useState(false);

    return (
        <>
            <button
                className=" d-flex btn btn-outline-light text-dark d-md-none m-2 bg-light align-items-center gap-1"
                onClick={() => setShowSidebar(true)}
                style={{height:"60px"}}
            >
             <strong> <FontAwesomeIcon icon={faBars} /></strong> Menu
            </button>

            <div className="d-none d-md-flex flex-column p-3 bg-light vh-100 border" style={{ width: '250px' }}>
                <SidebarContent user={user} handleLogout={handleLogout} />
            </div>

            <div
                className={`offcanvas offcanvas-start ${showSidebar ? 'show' : ''}`}
                style={{ visibility: showSidebar ? 'visible' : 'hidden' }}
                tabIndex="-1"
            >
                <div className="offcanvas-header">
                    <h5 className="offcanvas-title">Menu</h5>
                    <button type="button" className="btn-close" onClick={() => setShowSidebar(false)}></button>
                </div>
                <div className="offcanvas-body p-0">
                    <SidebarContent user={user} handleLogout={handleLogout} />
                </div>
            </div>
        </>
    );
}

function SidebarContent({ user, handleLogout }) {
    return (
        <div className="text-center mb-4 h-100 py-3">
            <img
                src={profile}
                alt="Profile"
                className="rounded-circle img-thumbnail img-fluid"
                style={{ width: '120px', height: '120px', objectFit: 'cover' }}
            />
            <h5 className="mt-3">{user?.name || "Admin"}</h5>

            <ul className="nav nav-pills flex-column mt-4 mb-auto">
                <li className="nav-item">
                    <a href="#" className="nav-link active">Dashboard</a>
                </li>
                <li>
                    <a href="#" className="nav-link text-dark">Favorite</a>
                </li>
                <li>
                    <a href="#" className="nav-link text-dark">Wishlist</a>
                </li>
                <li>
                    <a href="#" className="nav-link text-dark">Settings</a>
                </li>
                <li onClick={handleLogout}>
                    <a href="#" className="nav-link text-danger">Logout</a>
                </li>
            </ul>
        </div>
    );
}

export default Sidebar;
