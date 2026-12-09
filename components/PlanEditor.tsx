"use client";

import { useState, useEffect} from "react";
import type { PlannedMeal } from "@/lib/types";
import { loadPlan, savePlan } from "@/lib/storage";
import MealForm from "./MealForm";
import { time } from "console";


type PlanEditorProps = {
    initialPlan: PlannedMeal[];
};

/** A blank meal for the "Add meal" button, with a unique id. */
function newMeal(): PlannedMeal {
  return { 
    id: crypto.randomUUID(), 
    name: "", 
    time: "12:00", 
    calories: 0, 
    protein: 0, 
    carbs: 0, 
    fat: 0 };
}

export default function PlanEditor({ initialPlan }: PlanEditorProps) {
    // ----State---
    const [plan,setPlan] = useState(initialPlan);
    const [editing, setEditing] = useState<PlannedMeal | null>(null); // null = not editing

    // ----- Load the saved plan once, after page apppears -------
    useEffect(() => {
        const saved = loadPlan();
        if (saved) {
            setPlan(saved)
        }
    }, []);

    // ----- Handlers -------

    /** Sorts by time, updates screen and saves. Every change goes through here */
    function updatePlan(upadted: PlannedMeal[]) {
        const sorted = [ ...upadted].sort((a, b) => a.time.localeCompare(b.time));
        setPlan(sorted)
        savePlan(sorted)
    }

    // Adds new meal or replaces existing one with the same ID
    function saveMeal(meal: PlannedMeal) {
        const exists = plan.some((m) => m.id === meal.id);
        updatePlan(exists ? plan.map((m) => (m.id === meal.id ? meal : m)) : [...plan, meal]);
        setEditing(null); // close the form
    }

    //Remove form after asking to confirm
    function deleteMeal(meal: PlannedMeal) {
        if (!window.confirm(`Delete ${meal.name}?`)) {
            return
        }
        updatePlan(plan.filter((m) => m.id !== meal.id));
    }

    if (editing) {
        return <MealForm meal={editing} onSave={saveMeal} onCancel={() => setEditing(null)} />
    }

    const totalCalories = plan.reduce((sum, meal) => sum + meal.calories, 0)

    return (
        <>
            <p className="mt-1 text-sm text-gray-500">
                {plan.length} meals {totalCalories.toLocaleString("en-GB")} kcal planned
            </p>

            <section className="mt-4 rounded-2xl bg-white px-5 py-2">
                {plan.length === 0 && <p className="py-4 text-gray-500">No meals planned so far</p>}

                {plan.map((meal) => (
                    <div
                        key={meal.id}
                        className="flex items-center gap-2 border-b border-gray-100 py-3 last:border-b-0"
                    >
                        <div className="flex-1">
                            <p className="font-medium">
                                {meal.name} <span className="font-normal text-gray-500">- {meal.time}</span>
                            </p>
                            <p className="text-sm text-gray-500">
                                {meal.calories} kcal - {meal.protein}g protein 
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setEditing(meal)}
                            aria-label={`Edit ${meal.name}`}
                            className="min-h-11 rounded-lg px-3 text-sm font-semibold"
                        >
                            Edit
                        </button>
                        <button
                            type="button"
                            onClick={() => deleteMeal(meal)}
                            aria-label={`delete ${meal.name}`}
                            className="min-h-11 rounded-lg px-3 text-sm font-semibold text-red-700"
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </section>

            <button
             type="button"
             onClick={() => setEditing(newMeal())}
             className="mt-4 min-h-12 w-full rounded-xl bg-gray-900 font-bold text-white"
             >
                + Add Meal
             </button>

        </>
    )
}

