import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import DashboardLayout from "./components/DashboardLayout";
import LandingPage from "./pages/LandingPage";
import UploadPage from "./pages/UploadPage";
import DashboardPage from "./pages/DashboardPage";
import CareerPage from "./pages/CareerPage";
import SkillGapPage from "./pages/SkillGapPage";
import RoadmapPage from "./pages/RoadmapPage";
import InterviewPage from "./pages/InterviewPage";
import ReportPage from "./pages/ReportPage";

function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <div className="min-h-screen">
            <Navbar />
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/upload" element={<UploadPage />} />
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<DashboardPage />} />
                <Route path="career" element={<CareerPage />} />
                <Route path="skill-gap" element={<SkillGapPage />} />
                <Route path="roadmap" element={<RoadmapPage />} />
                <Route path="interview" element={<InterviewPage />} />
                <Route path="report" element={<ReportPage />} />
              </Route>
            </Routes>
          </div>
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
