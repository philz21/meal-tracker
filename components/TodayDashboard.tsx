// The "brain" of the Today screen. It owns the meal plan, today's log and
// the targets, works out the totals, and passes everything down to the
// components that display it. Children report clicks back up via toggleMeal.

"use client"; // Runs in the browser: uses state, clicks and localStorage

import { useEffect, useState } from "react";
import { loadPlan, loadLoggedIds, saveLoggedIds, loadProfile } from "@/lib/storage";
import type { Meal, Targets, PlannedMeal } from "@/lib/types";
import { getTotals } from "@/lib/nutrition";
import NextMealCard from "@/components/NextMealCard";
import CalorieRing from "@/components/CalorieRing";
import MacroBar from "@/components/MacroBar";
import MealList from "@/components/MealList";
import { calculateTargets } from "@/lib/goals";

type TodayDashboardProps = {
    initialPlan: PlannedMeal[];  // sample meals, used until a saved plan loads
    initialTargets: Targets;    // sample targets, used until a saved profile loads
};

export default function TodayDashboard({ initialPlan, initialTargets}: TodayDashboardProps) {
    // ----- State ------
    const [plan, setPlan] = useState(initialPlan);  // planned meals
    const [loggedIds, setLoggedIds] = useState<string[]>([]); // Ids eaten today
    const [targets, setTargets] = useState(initialTargets) // daily targets

    useEffect(() => {
        const savedPlan = loadPlan();
        if (savedPlan) {
            setPlan(savedPlan);
        }

        setLoggedIds(loadLoggedIds());

        const profile = loadProfile();
        if (profile) {
            setTargets(calculateTargets(profile));
        }
    }, []); // [] = run once only

    // ---- Combine the plan and today's log ----
    // Each planned meal gets logged: true/false depending on whether its id
    // is in today's log. Calculated fresh every render, never stored.
    const meals: Meal[] = plan.map((meal) => ({
        ...meal,
        logged: loggedIds.includes(meal.id),
    }));

    // runs when a meal is clicked. flips it: unlogged > logged, or logged > unlogged.
    // links to NextMealCard and MealList so the can report clicks
    function toggleMeal(id: string) {
        const updated = loggedIds.includes(id)
         ?loggedIds.filter((loggedId) => loggedId !== id)
         : [...loggedIds, id];
        
        setLoggedIds(updated);              
        saveLoggedIds(updated); // Save straight away so logged meals are still there after refresh
    }
    
    //numbers for Calorie ring
    const totals = getTotals(meals);
    const caloriesLeft = Math.max(targets.calories - totals.calories, 0);

    const macros = [
        { label: "Protein", current: totals.protein, target: targets.protein, colour: "#1D4ED8" },
        { label: "Carbs", current: totals.carbs, target: targets.carbs, colour: "#0F766E" },
        { label: "Fat", current: totals.fat, target: targets.fat, colour: "#b36b07" },
    ];

    // visible display
    return (
        <>
            <NextMealCard meals={meals} caloriesLeft={caloriesLeft} onLog={toggleMeal} />

            <CalorieRing eaten={totals.calories} target={targets.calories} />

            <section className="mt-4 flex flex-col gap-4 rounded-2xl bg-white p-5">
                {macros.map((macro) => (
                    <MacroBar
                        key={macro.label}
                        label={macro.label}
                        current={macro.current}
                        target={macro.target}
                        colour={macro.colour}
                    />
                ))}
            </section>

            <MealList meals={meals} onToggle={toggleMeal} />
        </>
    );
}



