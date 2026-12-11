import Link from "next/link"
import GoalsForm from "@/components/GoalsForm"

export default function GoalsPage() {
    return (
        <main className="min-h-screen bg-stone-100 p-5 pb-24 text-gray-900">
            <h1 className="mt-2 text-3xl font-bold"> Your goals </h1>
            <GoalsForm />
        </main>
    );
}