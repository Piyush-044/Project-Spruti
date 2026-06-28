import { Metadata } from "next";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import TeacherDashboard from "@/components/teacher/TeacherDashboard";

export const metadata: Metadata = {
  title: "Teacher Dashboard – SPURTI AI",
  description: "AI-powered teacher analytics and student intelligence command center.",
};

export default function TeacherPage() {
  return (
    <DashboardLayout>
      <TeacherDashboard />
    </DashboardLayout>
  );
}
