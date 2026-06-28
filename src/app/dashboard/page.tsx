import { Metadata } from "next";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardHome from "@/components/dashboard/DashboardHome";

export const metadata: Metadata = {
  title: "Dashboard – SPURTI AI",
  description: "Your AI-powered learning dashboard. Track progress, complete missions, and grow every day.",
};

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardHome />
    </DashboardLayout>
  );
}
