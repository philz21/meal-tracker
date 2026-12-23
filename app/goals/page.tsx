import GoalsForm from "@/components/GoalsForm"
import ClientOnly from "@/components/ClientOnly";

export default function GoalsPage() {
    return (
        <main className="mx-auto w-full max-w-2xl p-5 pb-24">
            <h1 className="mt-2 text-3xl font-bold"> Your goals </h1>
            <ClientOnly fallback={<p className="mt-4 text-gray-500">Loading...</p>}>
                <GoalsForm />
            </ClientOnly>


        </main>
    );
}