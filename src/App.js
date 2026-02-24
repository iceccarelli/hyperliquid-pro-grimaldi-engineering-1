// src/App.js
import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import "./App.css";

// Theme
import theme from "./theme/theme";

// Context
import { AppProvider } from "./contexts/AppContext";

// Layout and Loading Component
import LoadingScreen from "./components/common/LoadingScreen";
const Layout = lazy(() => import("./components/common/Layout"));

// Lazy-loaded screens
const LoginScreen = lazy(() => import("./screens/LoginScreen"));
const DashboardScreen = lazy(() => import("./screens/DashboardScreen"));
const BookingsScreen = lazy(() => import("./screens/BookingsScreen"));
const BookingDetailScreen = lazy(() => import("./screens/BookingDetailScreen"));
const RobotsScreen = lazy(() => import("./screens/RobotsScreen"));
const RobotDetailsScreen = lazy(() => import("./screens/RobotDetailsScreen"));
const LocationsScreen = lazy(() => import("./screens/LocationsScreen"));
const ClientsScreen = lazy(() => import("./screens/ClientsScreen"));
const AnalyticsScreen = lazy(() => import("./screens/AnalyticsScreen"));
const KnowledgeBaseScreen = lazy(() => import("./screens/KnowledgeBaseScreen"));
const ProfileScreen = lazy(() => import("./screens/ProfileScreen"));
const SettingsScreen = lazy(() => import("./screens/SettingsScreen"));
const NotFoundScreen = lazy(() => import("./screens/NotFoundScreen"));

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  // In a real app, you would check authentication status from context
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  if (!isAuthenticated) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppProvider>
        <BrowserRouter>
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<LoginScreen />} />

              {/* Protected Routes */}
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Layout />
                  </ProtectedRoute>
                }
              >
                {/* Default redirect to dashboard */}
                <Route index element={<Navigate to="/dashboard" replace />} />

                {/* Main routes */}
                <Route path="dashboard" element={<DashboardScreen />} />
                <Route path="robots" element={<RobotsScreen />} />
                <Route path="robots/:id" element={<RobotDetailsScreen />} />
                <Route path="bookings" element={<BookingsScreen />} />
                <Route path="bookings/:id" element={<BookingDetailScreen />} />
                <Route path="locations" element={<LocationsScreen />} />
                <Route path="clients" element={<ClientsScreen />} />
                <Route path="analytics" element={<AnalyticsScreen />} />
                <Route
                  path="knowledge-base"
                  element={<KnowledgeBaseScreen />}
                />

                {/* User routes */}
                <Route path="profile" element={<ProfileScreen />} />
                <Route path="settings" element={<SettingsScreen />} />
              </Route>

              {/* 404 Route */}
              <Route path="*" element={<NotFoundScreen />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
