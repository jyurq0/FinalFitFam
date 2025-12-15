import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Feed from './pages/Feed';
import Chat from './pages/Chat';
import Community from './pages/Community';
import Challenges from './pages/Challenges';
import Profile from './pages/Profile';
import Feedback from './pages/Feedback';
import BottomNav from './components/BottomNav';
import FeedbackPopup from './components/FeedbackPopup';

// Protected route wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Redirect to onboarding if user is new
  if (user?.isNew) {
    return <Navigate to="/onboarding" replace />;
  }

  return children;
};

// Layout wrapper for pages with bottom nav
const AppLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto bg-white min-h-screen relative pb-20">
        {children}
        <BottomNav />
      </div>
    </div>
  );
};

function AppRoutes() {
  const { isAuthenticated, user } = useAuth();
  const [showFeedbackPopup, setShowFeedbackPopup] = useState(false);

  // Show feedback popup 1 minute after login
  useEffect(() => {
    if (isAuthenticated && !user?.isNew) {
      const timer = setTimeout(() => {
        setShowFeedbackPopup(true);
      }, 60000); // 60000ms = 1 minute

      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, user?.isNew]);

  return (
    <>
      <FeedbackPopup
        isOpen={showFeedbackPopup}
        onClose={() => setShowFeedbackPopup(false)}
      />
      <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated && !user?.isNew ? (
            <Navigate to="/feed" replace />
          ) : (
            <Login />
          )
        }
      />
      <Route
        path="/onboarding"
        element={
          isAuthenticated ? <Onboarding /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/feed"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Feed />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/chat"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Chat />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/community"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Community />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/challenges"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Challenges />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Profile />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/feedback"
        element={
          <ProtectedRoute>
            <Feedback />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/feed" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
