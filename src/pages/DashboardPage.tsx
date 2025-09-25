import React from 'react';
import { TrendingUp, Users, HandCoins, Ticket, ArrowUp, ArrowDown } from 'lucide-react';

const DashboardPage = () => {
  const stats = [
    {
      name: 'Total Leads',
      value: '2,543',
      change: '+12.5%',
      changeType: 'increase',
      icon: Users
    },
    {
      name: 'Active Deals',
      value: '156',
      change: '+8.2%',
      changeType: 'increase',
      icon: HandCoins
    },
    {
      name: 'Open Tickets',
      value: '23',
      change: '-4.1%',
      changeType: 'decrease',
      icon: Ticket
    },
    {
      name: 'Revenue',
      value: '$45,280',
      change: '+15.3%',
      changeType: 'increase',
      icon: TrendingUp
    }
  ];

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h1 className="h3 fw-bold text-dark">Dashboard</h1>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="col-12 col-md-6 col-lg-3">
              <div className="card h-100">
                <div className="card-body d-flex align-items-center">
                  <div className="flex-grow-1">
                    <p className="small text-secondary mb-1">{stat.name}</p>
                    <p className="h4 fw-bold text-dark mb-2">{stat.value}</p>
                    <div className="d-flex align-items-center">
                      {stat.changeType === 'increase' ? (
                        <ArrowUp className="me-1 text-success" />
                      ) : (
                        <ArrowDown className="me-1 text-danger" />
                      )}
                      <span className={`small fw-medium ${
                        stat.changeType === 'increase' ? 'text-success' : 'text-danger'
                      }`}>
                        {stat.change}
                      </span>
                      <span className="small text-secondary ms-1">vs last month</span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 ms-3">
                    <Icon className="text-primary" style={{width:32, height:32}} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="card-header border-bottom">
          <h2 className="h5 fw-semibold text-dark mb-0">Recent Activity</h2>
        </div>
        <div className="card-body">
          <div className="d-flex flex-column gap-3">
            <div className="d-flex align-items-center gap-3">
              <div className="rounded-circle bg-success" style={{width:8, height:8}}></div>
              <div className="flex-grow-1">
                <p className="small text-dark mb-1">New ticket created: "Payment Failure Issue"</p>
                <p className="small text-secondary mb-0">2 hours ago</p>
              </div>
            </div>
            <div className="d-flex align-items-center gap-3">
              <div className="rounded-circle bg-primary" style={{width:8, height:8}}></div>
              <div className="flex-grow-1">
                <p className="small text-dark mb-1">Deal moved to "Qualified" stage</p>
                <p className="small text-secondary mb-0">4 hours ago</p>
              </div>
            </div>
            <div className="d-flex align-items-center gap-3">
              <div className="rounded-circle bg-warning" style={{width:8, height:8}}></div>
              <div className="flex-grow-1">
                <p className="small text-dark mb-1">New lead assigned to Sarah Johnson</p>
                <p className="small text-secondary mb-0">6 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;