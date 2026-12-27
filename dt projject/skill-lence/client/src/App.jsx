import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginPage } from './pages/Login';
import { DashboardPage } from './pages/Dashboard';
import { StudentProgressPage } from './pages/StudentProgress';
import { DeveloperAnalyticsPage } from './pages/DeveloperAnalytics';
import { RecruiterDashboardPage } from './pages/RecruiterDashboard';
import { AdminQuizPage } from './pages/AdminQuiz';
import { AITestsPage } from './pages/AITests';
import { QuizPage } from './components/Quiz';

function AppRouter() {
  const { token, user, logout } = useAuth();

  const rolePages = {
    student: '/student-progress',
    developer: '/developer-analytics',
    recruiter: '/recruiter-dashboard',
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to={token ? '/dashboard' : '/login'} replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz"
          element={
            <ProtectedRoute>
              <QuizPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ai-tests"
          element={
            <ProtectedRoute>
              <AITestsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-progress"
          element={
            <ProtectedRoute roles={['student']}>
              <StudentProgressPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/developer-analytics"
          element={
            <ProtectedRoute roles={['developer']}>
              <DeveloperAnalyticsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter-dashboard"
          element={
            <ProtectedRoute roles={['recruiter']}>
              <RecruiterDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-quiz"
          element={
            <ProtectedRoute roles={['admin']}>
              <AdminQuizPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
