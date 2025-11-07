import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navigation } from './components/Navigation';
import { DashboardPage } from './pages/DashboardPage';
import { HospitalsPage } from './pages/HospitalsPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { mockHospitals } from './data/mockData';
import { mockAppointments } from './data/mockAppointments';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage hospitals={mockHospitals} onNavigate={setCurrentPage} />;
      case 'hospitals':
        return <HospitalsPage hospitals={mockHospitals} />;
      case 'doctors':
        return <DoctorsPage hospitals={mockHospitals} />;
      case 'appointments':
        return <AppointmentsPage appointments={mockAppointments} />;
      case 'analytics':
        return <AnalyticsPage hospitals={mockHospitals} appointments={mockAppointments} />;
      default:
        return <DashboardPage hospitals={mockHospitals} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderPage()}
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
