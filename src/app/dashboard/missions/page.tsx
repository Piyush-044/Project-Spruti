import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DailyMissions from "@/components/dashboard/DailyMissions";

function DailyMissionsSection() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-black text-2xl text-white mb-1">Daily Missions</h1>
        <p className="text-white/40">Complete challenges to gain XP, unlock rewards, and level up your twin</p>
      </div>

      <DailyMissions />
    </div>
  );
}

export default function Page() {
  return <DashboardLayout><DailyMissionsSection /></DashboardLayout>;
}
