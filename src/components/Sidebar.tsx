import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  HandCoins, 
  Ticket 
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Leads', path: '/leads', icon: Users },
    { name: 'Companies', path: '/companies', icon: Building2 },
    { name: 'Deals', path: '/deals', icon: HandCoins },
    { name: 'Tickets', path: '/tickets', icon: Ticket },
  ];

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="d-flex flex-column align-items-center bg-white shadow border-end" style={{width: '6rem', minHeight: '100vh'}}>
      {/* Header */}
      <div className="py-4 border-bottom text-center w-100">
        <h1 className="h5 fw-bold text-dark mb-0">CRM</h1>
      </div>

      {/* Menu */}
      <nav className="mt-4 d-flex flex-column align-items-center gap-3 w-100">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);

          return (
            <Link
              key={item.name}
              to={item.path}
              className="d-flex flex-column align-items-center text-decoration-none"
            >
              {/* Circular button */}
              <div
                className={`d-flex align-items-center justify-content-center rounded-circle border mb-1 ${
                  active ? 'bg-primary border-primary text-white' : 'bg-light border-secondary text-secondary'
                }`} style={{width: '3.5rem', height: '3.5rem', transition: 'background 0.2s, color 0.2s'}}
              >
                <Icon size={24} />
              </div>

              {/* Label below */}
              <span
                className={`small fw-medium text-center ${
                  active ? 'text-primary' : 'text-secondary'
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
