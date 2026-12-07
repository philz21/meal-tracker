"use client";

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
    initialPlan: PlannedMeal[];
    initialTargets: Targets;
};

export default function TodayDashboard({ initialPlan, initialTargets}: TodayDashboardProps) {
    const [plan, setPlan] = useState(initialPlan);  // my meals (name, time, macros)
    const [loggedIds, setLoggedIds] = useState<string[]>([]); // e.g. ["1", "2"]
    const [targets, setTargets] = useState(initialTargets)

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
    }, []);

    const meals: Meal[] = plan.map((meal) => ({
        ...meal,
        logged: loggedIds.includes(meal.id),
    }));

    function toggleMeal(id: string) {
        const updated = loggedIds.includes(id)
         ?loggedIds.filter((loggedId) => loggedId !== id)
         : [...loggedIds, id];
        
        setLoggedIds(updated);              
        saveLoggedIds(updated); // Save straight away so logged meals are still there after refresh
    }
    

    const totals = getTotals(meals);
    const caloriesLeft = Math.max(targets.calories - totals.calories, 0);

    const macros = [
        { label: "Protein", current: totals.protein, target: targets.protein, colour: "#1D4ED8" },
        { label: "Carbs", current: totals.carbs, target: targets.carbs, colour: "#0F766E" },
        { label: "Fat", current: totals.fat, target: targets.fat, colour: "#b36b07" },
    ];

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



