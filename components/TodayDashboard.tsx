"use client";

import { useEffect, useState } from "react";
import { loadMeals, saveMeals, loadProfile } from "@/lib/storage";
import type { Meal, Targets } from "@/lib/types";
import { getTotals } from "@/lib/nutrition";
import NextMealCard from "@/components/NextMealCard";
import CalorieRing from "@/components/CalorieRing";
import MacroBar from "@/components/MacroBar";
import MealList from "@/components/MealList";
import { calculateTargets } from "@/lib/goals";

type TodayDashboardProps = {
    initialMeals: Meal[];
    initialTargets: Targets;
};

export default function TodayDashboard({ initialMeals, initialTargets}: TodayDashboardProps) {
    const [meals, setMeals] = useState(initialMeals);

    useEffect(() => {
        const saved = loadMeals();
        if (saved) {
            setMeals(saved);
        }
    }, []);

    function toggleMeal(id: string) {
        const updated = meals.map((meal) =>
            meal.id === id ? { ...meal, logged: !meal.logged } : meal
        );
        setMeals(updated);              // update the screen
        saveMeals(updated);             // remember it in localStorage
    }
    

    const totals = getTotals(meals);
    const caloriesLeft = Math.max(initialTargets.calories - totals.calories, 0);

    const macros = [
        { label: "Protein", current: totals.protein, target: initialTargets.protein, colour: "#1D4ED8" },
        { label: "Carbs", current: totals.carbs, target: initialTargets.carbs, colour: "#0F766E" },
        { label: "Fat", current: totals.fat, target: initialTargets.fat, colour: "#b36b07" },
    ];

    return (
        <>
            <NextMealCard meals={meals} caloriesLeft={caloriesLeft} onLog={toggleMeal} />

            <CalorieRing eaten={totals.calories} target={initialTargets.calories} />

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



