import { Routes, Route } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProtectedRoute } from "@/components/common/ProtectedRoute";

import { LandingPage } from "@/pages/LandingPage";
import { LoginPage } from "@/pages/LoginPage";
import { SignupPage } from "@/pages/SignupPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { ResumeUploadPage } from "@/pages/ResumeUploadPage";
import { ResumeAnalysisPage } from "@/pages/ResumeAnalysisPage";
import { CareerChatPage } from "@/pages/CareerChatPage";
import { InterviewPrepPage } from "@/pages/InterviewPrepPage";
import { CoverLetterPage } from "@/pages/CoverLetterPage";
import { SkillGapPage } from "@/pages/SkillGapPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function AppRouter() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/resume/upload" element={<ProtectedRoute><ResumeUploadPage /></ProtectedRoute>} />
          <Route path="/resume/analysis/:resumeId" element={<ProtectedRoute><ResumeAnalysisPage /></ProtectedRoute>} />
          <Route path="/chat" element={<ProtectedRoute><CareerChatPage /></ProtectedRoute>} />
          <Route path="/interview" element={<ProtectedRoute><InterviewPrepPage /></ProtectedRoute>} />
          <Route path="/cover-letter" element={<ProtectedRoute><CoverLetterPage /></ProtectedRoute>} />
          <Route path="/skills" element={<ProtectedRoute><SkillGapPage /></ProtectedRoute>} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
