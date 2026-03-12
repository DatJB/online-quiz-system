import { createBrowserRouter } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentHome from "./pages/student/Home";
import ExamPage from "./pages/student/ExamPage";
import ResultPage from "./pages/student/ResultPage";
import StudentProfile from "./pages/student/StudentProfile";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/Dashboard";
import ManageExams from "./pages/admin/ManageExams";
import CreateEditExam from "./pages/admin/CreateEditExam";
import Statistics from "./pages/admin/Statistics";
import StudentResults from "./pages/admin/StudentResults";
import ManageStudents from "./pages/admin/ManageStudents";
import CreateEditStudent from "./pages/admin/CreateEditStudent";
import AdminProfile from "./pages/admin/AdminProfile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/student/home",
    Component: StudentHome,
  },
  {
    path: "/student/exam/:examId",
    Component: ExamPage,
  },
  {
    path: "/student/result/:examId",
    Component: ResultPage,
  },
  {
    path: "/student/profile",
    Component: StudentProfile,
  },
  {
    path: "/admin",
    Component: AdminLogin,
  },
  {
    path: "/admin/dashboard",
    Component: AdminDashboard,
  },
  {
    path: "/admin/exams",
    Component: ManageExams,
  },
  {
    path: "/admin/exams/create",
    Component: CreateEditExam,
  },
  {
    path: "/admin/exams/edit/:examId",
    Component: CreateEditExam,
  },
  {
    path: "/admin/statistics",
    Component: Statistics,
  },
  {
    path: "/admin/students",
    Component: StudentResults,
  },
  {
    path: "/admin/manage-students",
    Component: ManageStudents,
  },
  {
    path: "/admin/students/create",
    Component: CreateEditStudent,
  },
  {
    path: "/admin/students/edit/:studentId",
    Component: CreateEditStudent,
  },
  {
    path: "/admin/profile",
    Component: AdminProfile,
  },
]);