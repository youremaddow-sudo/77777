import React from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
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

  const activeRouteKey =
    preferences.portalRole === 'teacher' ? `teacher-${teacherRoute}` : `admin-${adminRoute}`;

  return (
    <MotionConfig reducedMotion={preferences.liteMode ? 'always' : 'user'}>
      {!isAuthenticated ? (
        <LoginScreen />
      ) : (
        <LayoutShell>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRouteKey}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {preferences.portalRole === 'teacher' ? renderTeacherScreen() : renderAdminScreen()}
            </motion.div>
          </AnimatePresence>
          <ModalsHost />
        </LayoutShell>
      )}
    </MotionConfig>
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
