import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, AdminRoute, StudentRoute } from './components/ProtectedRoute';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

import LoadingSpinner from './components/LoadingSpinner';

// Student and admin pages are loaded on demand so the first visit downloads
// only what it needs (the code editor and charts are large).
const Dashboard = lazy(() => import('./pages/student/Dashboard'));
const Aptitude = lazy(() => import('./pages/student/Aptitude'));
const AptitudeRunner = lazy(() => import('./pages/student/AptitudeRunner'));
const Coding = lazy(() => import('./pages/student/Coding'));
const CodingWorkspace = lazy(() => import('./pages/student/CodingWorkspace'));
const ResumeAnalyzer = lazy(() => import('./pages/student/ResumeAnalyzer'));
const InterviewPrep = lazy(() => import('./pages/student/InterviewPrep'));
const MockInterview = lazy(() => import('./pages/student/MockInterview'));
const Profile = lazy(() => import('./pages/student/Profile'));
const StudyNotes = lazy(() => import('./pages/student/StudyNotes'));
const StudyPlanner = lazy(() => import('./pages/student/StudyPlanner'));
const ApplicationTracker = lazy(() => import('./pages/student/ApplicationTracker'));

const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminStudents = lazy(() => import('./pages/admin/AdminStudents'));
const AdminQuestions = lazy(() => import('./pages/admin/AdminQuestions'));
const AdminCoding = lazy(() => import('./pages/admin/AdminCoding'));
const AdminInterview = lazy(() => import('./pages/admin/AdminInterview'));
const AdminReports = lazy(() => import('./pages/admin/AdminReports'));
const AdminProfile = lazy(() => import('./pages/admin/AdminProfile'));

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <Suspense fallback={<LoadingSpinner text="Loading..." />}>
          <Routes>
            {/* Public Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Root Redirect */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Student Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route element={<Layout />}>
                {/* Student Only */}
                <Route element={<StudentRoute />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/aptitude" element={<Aptitude />} />
                  <Route path="/aptitude/test/:testId" element={<AptitudeRunner />} />
                  <Route path="/aptitude/review/:attemptId" element={<AptitudeRunner isReviewMode={true} />} />
                  <Route path="/coding" element={<Coding />} />
                  <Route path="/coding/:problemId" element={<CodingWorkspace />} />
                  <Route path="/resume" element={<ResumeAnalyzer />} />
                  <Route path="/resume-analyzer" element={<Navigate to="/resume" replace />} />
                  <Route path="/interviews" element={<Navigate to="/interview" replace />} />
                  <Route path="/interview" element={<InterviewPrep />} />
                  <Route path="/interview/practice/:questionId" element={<MockInterview />} />
                  <Route path="/learn" element={<StudyNotes />} />
                  <Route path="/planner" element={<StudyPlanner />} />
                  <Route path="/applications" element={<ApplicationTracker />} />
                  <Route path="/profile" element={<Profile />} />
                </Route>

                {/* Admin Only */}
                <Route element={<AdminRoute />}>
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                  <Route path="/admin/students" element={<AdminStudents />} />
                  <Route path="/admin/questions" element={<AdminQuestions />} />
                  <Route path="/admin/coding" element={<AdminCoding />} />
                  <Route path="/admin/interview" element={<AdminInterview />} />
                  <Route path="/admin/reports" element={<AdminReports />} />
                  <Route path="/admin/profile" element={<AdminProfile />} />
                </Route>
              </Route>
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
          </Suspense>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
