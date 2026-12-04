import Link from "next/link";
import { sampleMeals, targets } from "@/lib/sampleData";
import { getTotals } from "@/lib/nutrition";
import TodaysDate from "@/components/TodayDate";
import TodayDashboard from "@/components/TodayDashboard";


export default function Home() {
  // add up everything logged today.
  const totals = getTotals(sampleMeals);
  const caloriesLeft = Math.max(targets.calories - totals.calories, 0);
 
//macros progress diagram
  const macros = [
    {label: "Protein", current: totals.protein, target: targets.protein, colour: "#1D4ED8"},
    {label: "Carbs", current: totals.carbs, target: targets.carbs, colour: "#0F766E"},
    {label: "Fat", current: totals.fat, target: targets.fat, colour: "#b36b07"},
  ];

  return (
    <main className="min-h-screen bg-stone-100 p-5 text-gray-900">
      <TodaysDate />
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Today</h1>
        <Link href="/goals" className="rounded-full bg-white px-4 py-2 text-sm font-semibold">
          Goals
        </Link>
      </div>
      <TodayDashboard initialMeals={sampleMeals} initialTargets={targets} />



    </main>
  );
}
