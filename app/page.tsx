import { samplePlan, targets } from "@/lib/sampleData";
import TodaysDate from "@/components/TodayDate";
import TodayDashboard from "@/components/TodayDashboard";
import ClientOnly from "@/components/ClientOnly";


export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl p-5 pb-24">
      <TodaysDate />
      <h1 className="text-3xl font-bold">Today</h1>
      <ClientOnly fallback={<p className="mt-4 tesxt-gray-500">Loading...</p>}>
        <TodayDashboard initialPlan={samplePlan} initialTargets={targets} />
      </ClientOnly>
      



    </main>
  );
}
