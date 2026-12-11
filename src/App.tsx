import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LayoutShell } from './components/LayoutShell';
import { LoginScreen } from './components/LoginScreen';
import { ModalsHost } from './components/Modals';
import { MadrasaProvider, useMadrasa } from './context/MadrasaContext';
import { AttendancePage } from './pages/admin/AttendancePage';
import { BusPage } from './pages/admin/BusPage';
import { DashboardPage } from './pages/admin/DashboardPage';
import { FeesPage } from './pages/admin/FeesPage';
import { OverduePage } from './pages/admin/OverduePage';
import { ReportsPage } from './pages/admin/ReportsPage';
import { SettingsPage } from './pages/admin/SettingsPage';
import { StudentsPage } from './pages/admin/StudentsPage';
import { HistoryPage } from './pages/teacher/HistoryPage';
import { MyClassesPage } from './pages/teacher/MyClassesPage';
import { TakeAttendancePage } from './pages/teacher/TakeAttendancePage';
import { TeacherSettingsPage } from './pages/teacher/TeacherSettingsPage';

const MadrasaRouter: React.FC = () => {
  const { isAuthenticated, preferences, adminRoute, teacherRoute } = useMadrasa();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  const renderAdminScreen = () => {
    switch (adminRoute) {
      case 'dashboard':
        return <DashboardPage />;
      case 'students':
        return <StudentsPage />;
      case 'fees':
        return <FeesPage />;
      case 'overdue':
        return <OverduePage />;
      case 'bus':
        return <BusPage />;
      case 'attendance':
        return <AttendancePage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  const renderTeacherScreen = () => {
    switch (teacherRoute) {
      case 'classes':
        return <MyClassesPage />;
      case 'take-attendance':
        return <TakeAttendancePage />;
      case 'history':
        return <HistoryPage />;
      case 'settings':
        return <TeacherSettingsPage />;
      default:
        return <MyClassesPage />;
    }
  };

  return (
    <LayoutShell>
      {preferences.portalRole === 'teacher' ? renderTeacherScreen() : renderAdminScreen()}
      <ModalsHost />
    </LayoutShell>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <MadrasaProvider>
        <MadrasaRouter />
      </MadrasaProvider>
    </ErrorBoundary>
  );
}
