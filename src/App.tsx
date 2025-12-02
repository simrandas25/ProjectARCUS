import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import AIGrading from './pages/AIGrading';
import ResourceOptimization from './pages/ResourceOptimization';
import ResearchHub from './pages/ResearchHub';
import ARCUSConnect from './pages/ARCUSConnect';
import TaskManager from './pages/TaskManager';
import Login from './pages/Login';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <Login />} />
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <div className="min-h-screen bg-gray-50">
              <Navigation />
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/grading" element={<AIGrading />} />
                <Route path="/optimization" element={<ResourceOptimization />} />
                <Route path="/research" element={<ResearchHub />} />
                <Route path="/connect" element={<ARCUSConnect />} />
                <Route path="/tasks" element={<TaskManager />} />
              </Routes>
            </div>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App
