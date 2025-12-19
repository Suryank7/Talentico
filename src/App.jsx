import { RouterProvider, createBrowserRouter } from "react-router-dom";
import AppLayout from "./layouts/app-layout";
import ProtectedRoute from "./components/protected-route";
import { ThemeProvider } from "./components/theme-provider";
import Lottie from "lottie-react";
import Business from "../src/data/Business.json";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import "./App.css";

import LandingPage from "./pages/landing";
import Onboarding from "./pages/onboarding";
import PostJob from "./pages/post-job";
import JobListing from "./pages/jobListing";
import MyJobs from "./pages/my-jobs";
import SavedJobs from "./pages/saved-jobs";
import JobPage from "./pages/job";
// import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import ResumeAnalyzer from "./pages/resumeAnalyzer";
import InterviewCoach from "./pages/interviewCoach";


import "./App.css";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <LandingPage /> },
      {
        path: "/analyze-resume",
        element: (
          <ProtectedRoute role="candidate">
            <ResumeAnalyzer />
          </ProtectedRoute>
        ),
      },
      {
        path: "/coding-practice",
        element: (
          <ProtectedRoute role="candidate">
            <InterviewCoach/>
          </ProtectedRoute>
        ),
      },
      {
        path: "/onboarding",
        element: (
          <ProtectedRoute>
            <Onboarding />
          </ProtectedRoute>
        ),
      },
      {
        path: "/jobs",
        element: (
          <ProtectedRoute>
            <JobListing />
          </ProtectedRoute>
        ),
      },
      {
        path: "/post-job",
        element: (
          <ProtectedRoute role="recruiter">
            <PostJob />
          </ProtectedRoute>
        ),
      },
      {
        path: "/my-jobs",
        element: (
          <ProtectedRoute>
            <MyJobs />
          </ProtectedRoute>
        ),
      },
      {
        path: "/saved-jobs",
        element: (
          <ProtectedRoute role="candidate">
            <SavedJobs />
          </ProtectedRoute>
        ),
      },
      {
        path: "/job/:id",
        element: (
          <ProtectedRoute>
            <JobPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/jobs/:id",
        element: (
          <ProtectedRoute>
            <JobPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      {/* Background Animation */}
      {/* Background Gradient */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-background via-gray-900 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(22,163,74,0.05),transparent_50%)]"></div>
      </div>

      <RouterProvider router={router} />
      <Toaster richColors />
    </ThemeProvider>
  );
}

export default App;
