
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { JobOrders } from './components/JobOrders';
import { Assignments } from './components/Assignments';
import { Timesheets } from './components/Timesheets';
import { Approvals } from './components/Approvals';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'job-orders':
        return <JobOrders />;
      case 'assignments':
        return <Assignments />;
      case 'timesheets':
        return <Timesheets />;
      case 'approvals':
        return <Approvals />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
