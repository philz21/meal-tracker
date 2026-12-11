import { samplePlan, targets } from "@/lib/sampleData";
import TodaysDate from "@/components/TodayDate";
import TodayDashboard from "@/components/TodayDashboard";


export default function Home() {
  return (
    <main className="min-h-screen bg-stone-100 p-5 pb-24 text-gray-900">
      <TodaysDate />
      <h1 className="text-3xl font-bold">Today</h1>
      <TodayDashboard initialPlan={samplePlan} initialTargets={targets} />



    </main>
  );
}
