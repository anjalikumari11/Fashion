import React from 'react';
import DashboardLayout from './DashboardLayout';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartArrowDown, faClipboardList, faMessage, faNoteSticky, faUsers } from '@fortawesome/free-solid-svg-icons';
  
function DashboardHomePage() {
    return (
        <DashboardLayout>
            <div className="container mt-4">
                <div className="row g-4">
                    <DashboardCard icon={faCartArrowDown} title="Cart" count="10 items" />
                    <DashboardCard icon={faClipboardList} title="Orders" count="24 orders" />
                    <DashboardCard icon={faMessage} title="Messages" count="5 new" />
                    <DashboardCard icon={faNoteSticky} title="Notes" count="3 drafts" />
                    <DashboardCard icon={faUsers} title="Users" count="8 admins" />
                </div>
            </div>
        </DashboardLayout>
    );
}

function DashboardCard({ icon, title, count }) {
    return (
        <div className="col-sm-6 col-md-4 col-lg-3">
            <div className="card shadow-sm h-100">
                <div className="card-body d-flex align-items-center gap-3">
                    <FontAwesomeIcon icon={icon} size="2x" className="text-primary" />
                    <div>
                        <h6 className="mb-1">{title}</h6>
                        <small className="text-muted">{count}</small>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DashboardHomePage;