import PlanEditor from "@/components/PlanEditor";
import { samplePlan } from "@/lib/sampleData";
import ClientOnly from "@/components/ClientOnly";


export default function PlanPage() {
    return (
        <main className="mx-auto w-full max-w-2xl p-5 pb-24">
            <h1 className="mt-2 text-3xl font-bold">Meal plan</h1>
            <ClientOnly fallback={<p className="mt-4 text-gray-500">Loading...</p>}>
                <PlanEditor initialPlan={samplePlan} />
            </ClientOnly>


        </main>
    )
}