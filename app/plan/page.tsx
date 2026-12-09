import Link from "next/link";
import PlanEditor from "@/components/PlanEditor";
import { samplePlan } from "@/lib/sampleData";


export default function PlanPage() {
    return (
        <main className="min-h-screen bg-stone-100 p-5 text-gray-900">
            <Link href="/" className="text-sm text-gray-500">
                ← Back to Today
            </Link>
            <h1 className="mt-2 text-3xl font-bold">Meal plan</h1>
            <PlanEditor initialPlan={samplePlan} />
            
        </main>
    )
}