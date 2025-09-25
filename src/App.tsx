import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.tsx';
import TicketsPage from './pages/TicketsPage.tsx';
import TicketDetailPage from './pages/TicketDetailPage.tsx';
import DealsPage from './pages/DealsPage.tsx';
import DashboardPage from './pages/DashboardPage.tsx';
import LeadsPage from './pages/LeadsPage.tsx';
import CompaniesPage from './pages/CompaniesPage.tsx';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/leads" element={<LeadsPage />} />
          <Route path="/companies" element={<CompaniesPage />} />
          <Route path="/deals" element={<DealsPage />} />
          <Route path="/deals/:id" element={<DealsPage />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/tickets/:id" element={<TicketDetailPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;