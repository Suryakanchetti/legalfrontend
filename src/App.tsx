import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login, Signup, Dashboard, Clients, Matters, MatterDetail, JournalEntries } from '@/pages';
import { AuthenticatedLayout } from '@/components/layouts';
import ProtectedRoute from '@/components/ProtectedRoute';
import { ClientsProvider, MattersProvider } from '@/contexts';
import './App.css';

function App() {
  return (
    <ClientsProvider>
      <MattersProvider>
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected routes with authenticated layout */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <AuthenticatedLayout>
                    <Dashboard />
                  </AuthenticatedLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <AuthenticatedLayout>
                    <Dashboard />
                  </AuthenticatedLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/clients"
              element={
                <ProtectedRoute>
                  <AuthenticatedLayout>
                    <Clients />
                  </AuthenticatedLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/matters"
              element={
                <ProtectedRoute>
                  <AuthenticatedLayout>
                    <Matters />
                  </AuthenticatedLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/matters/:id"
              element={
                <ProtectedRoute>
                  <AuthenticatedLayout>
                    <MatterDetail />
                  </AuthenticatedLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/journal-entries"
              element={
                <ProtectedRoute>
                  <AuthenticatedLayout>
                    <JournalEntries />
                  </AuthenticatedLayout>
                </ProtectedRoute>
              }
            />

            {/* Redirect unknown routes to dashboard */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </MattersProvider>
    </ClientsProvider>
  );
}

export default App;
