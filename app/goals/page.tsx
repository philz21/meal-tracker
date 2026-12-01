import Link from "next/link"
import GoalsForm from "@/components/GoalsForm"

export default function GoalsPage() {
    return (
        <main className="min-h-screen bg-stone-100 p-5 text-gray-900">
            <Link href="/" className="text-sm text-gray-500">
            Back to Today
            </Link>
            <h1 className="mt-2 text-3xl font-bold"> Your goals </h1>
            <GoalsForm />
        </main>
    );
}