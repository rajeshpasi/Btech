import { Routes, Route } from 'react-router';
import Layout from '../../shared/components/Layout';
import DashboardPage from '../../pages/DashboardPage';
import CoursesPage from '../../pages/CoursesPage';
import SubjectDetailPage from '../../pages/SubjectDetailPage';
import AIAssistantPage from '../../pages/AIAssistantPage';
import SmartRevisionPage from '../../pages/SmartRevisionPage';
import ProgressPage from '../../pages/ProgressPage';
import ProfilePage from '../../pages/ProfilePage';
import LearningPathPage from '../../pages/LearningPathPage';
import StudyRoomPage from '../../pages/StudyRoomPage';
import LoginPage from '../../pages/auth/LoginPage';
import SignupPage from '../../pages/auth/SignupPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public / Auth Routes (No Sidebar) */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Private / Layout Routes */}
      <Route element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="courses/:subjectId" element={<SubjectDetailPage />} />
        <Route path="learning-path" element={<LearningPathPage />} />
        <Route path="study-room" element={<StudyRoomPage />} />
        <Route path="ai-assistant" element={<AIAssistantPage />} />
        <Route path="smart-revision" element={<SmartRevisionPage />} />
        <Route path="progress" element={<ProgressPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}
