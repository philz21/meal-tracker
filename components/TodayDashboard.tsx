// The "brain" of the Today screen. It owns the meal plan, today's log and
// the targets, works out the totals, and passes everything down to the
// components that display it. Children report clicks back up via toggleMeal.

"use client"; // Runs in the browser: uses state, clicks and localStorage
import { saveLoggedIds, todayLogKey, PLAN_KEY, PROFILE_KEY } from "@/lib/storage";
import type { Meal, Targets, PlannedMeal, Profile } from "@/lib/types";
import { getTotals } from "@/lib/nutrition";
import NextMealCard from "@/components/NextMealCard";
import CalorieRing from "@/components/CalorieRing";
import MacroBar from "@/components/MacroBar";
import MealList from "@/components/MealList";
import { calculateTargets } from "@/lib/goals";
import { useStoredJson } from "@/lib/usedStoredJson";
import Link from "next/link";

type TodayDashboardProps = {
    initialPlan: PlannedMeal[];  // sample meals, used until a saved plan loads
    initialTargets: Targets;    // sample targets, used until a saved profile loads
};

const NO_LOGGED_IDS: string[] = [];

export default function TodayDashboard({ initialPlan, initialTargets}: TodayDashboardProps) {
    // ----- State ------
    const plan = useStoredJson<PlannedMeal[]>(PLAN_KEY, initialPlan); // planned meals
    const loggedIds = useStoredJson<string[]>(todayLogKey(), NO_LOGGED_IDS);
    const profile = useStoredJson<Profile | null>(PROFILE_KEY, null);
    
    const targets = profile ? calculateTargets(profile) : initialTargets

    // No meals planned yet: point the Plan page instead of showing empty cards
    if (plan.length === 0) {
        return(
            <section className="mt-4 rounded-2xl bg-white p-5 text-center">
                <p className="front-semibold">No meals planned yet</p>
                <p className="mt-1 text-sm text-gray-500">Add your meals to start tracking your meals</p>
                <Link
                    href="/plan"
                    className="mt-4 inline-block rounded-xl bg-gray-900 px-5 py-3 font-bold text-white"
                >
                    Plan my meals
                </Link>
            </section>
        );
    }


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
        <div className="md:grid md:grid-cols-2 md:gap-6">
                {/* Left column: upcoming meal, calorie ring and macros */}
            <div>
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
            </div>
            
            {/* Right column: todays meals */}
            <div>
                <MealList meals={meals} onToggle={toggleMeal} />
            </div>
        </div>
    );
}



