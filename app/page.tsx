import Link from "next/link";
import { samplePlan, targets } from "@/lib/sampleData";
import TodaysDate from "@/components/TodayDate";
import TodayDashboard from "@/components/TodayDashboard";


export default function Home() {
  return (
    <main className="min-h-screen bg-stone-100 p-5 text-gray-900">
      <TodaysDate />
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Today</h1>
        <Link href="/goals" className="rounded-full bg-white px-4 py-2 text-sm font-semibold">
          Goals
        </Link>
        <Link href="/plan" className="rounded-full bg-white px-4 py-2 text-sm font-semibold">
        Plan
        </Link>
      </div>
      <TodayDashboard initialPlan={samplePlan} initialTargets={targets} />



    </main>
  );
}
