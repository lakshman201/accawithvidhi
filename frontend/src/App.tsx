import { lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MarketingLayout } from "@/components/layout/MarketingLayout";
import { StudyLayout } from "@/components/layout/StudyLayout";

const HomePage = lazy(async () => {
  const m = await import("@/pages/HomePage");
  return { default: m.HomePage };
});
const CoursesPage = lazy(async () => {
  const m = await import("@/pages/CoursesPage");
  return { default: m.CoursesPage };
});
const CourseDetailPage = lazy(async () => {
  const m = await import("@/pages/CourseDetailPage");
  return { default: m.CourseDetailPage };
});
const CheckoutPage = lazy(async () => {
  const m = await import("@/pages/CheckoutPage");
  return { default: m.CheckoutPage };
});
const StudyHubLandingPage = lazy(async () => {
  const m = await import("@/pages/StudyHubPage");
  return { default: m.StudyHubLandingPage };
});
const PlannersPage = lazy(async () => {
  const m = await import("@/pages/PlannersPage");
  return { default: m.PlannersPage };
});
const TestSeriesPage = lazy(async () => {
  const m = await import("@/pages/TestSeriesPage");
  return { default: m.TestSeriesPage };
});
const MockEvaluationPage = lazy(async () => {
  const m = await import("@/pages/MockEvaluationPage");
  return { default: m.MockEvaluationPage };
});
const ConsultationCallPage = lazy(async () => {
  const m = await import("@/pages/ConsultationCallPage");
  return { default: m.ConsultationCallPage };
});
const CoursesPageNew = lazy(async () => {
  const m = await import("@/pages/CoursesPageNew");
  return { default: m.CoursesPageNew };
});
const AboutUsPage = lazy(async () => {
  const m = await import("@/pages/AboutUsPage");
  return { default: m.AboutUsPage };
});
const StudyHubPage = lazy(async () => {
  const m = await import("@/pages/StudyHubPage");
  return { default: m.StudyHubPage };
});
const LoginPage = lazy(async () => {
  const m = await import("@/pages/LoginPage");
  return { default: m.LoginPage };
});
const RegisterPage = lazy(async () => {
  const m = await import("@/pages/RegisterPage");
  return { default: m.RegisterPage };
});
const VerifyEmailPage = lazy(async () => {
  const m = await import("@/pages/VerifyEmailPage");
  return { default: m.VerifyEmailPage };
});
const NotFoundPage = lazy(async () => {
  const m = await import("@/pages/NotFoundPage");
  return { default: m.NotFoundPage };
});

function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route element={<MarketingLayout />}>
            <Route index element={<HomePage />} />
            <Route path="planners" element={<PlannersPage />} />
            <Route path="test-series" element={<TestSeriesPage />} />
            <Route path="mock-evaluation" element={<MockEvaluationPage />} />
            <Route path="consultation-call" element={<ConsultationCallPage />} />
            <Route path="courses-new" element={<CoursesPageNew />} />
            <Route path="about-us" element={<AboutUsPage />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="verify-email" element={<VerifyEmailPage />} />
            <Route path="study" element={<StudyHubLandingPage />} />
            <Route path="courses/:slug/checkout" element={<CheckoutPage />} />
            <Route path="courses/:slug" element={<CourseDetailPage />} />
            <Route path="404" element={<NotFoundPage />} />
          </Route>

          <Route element={<StudyLayout />}>
            <Route path="courses/:courseId/study" element={<StudyHubPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;
