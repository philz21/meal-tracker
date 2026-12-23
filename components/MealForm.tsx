// Form for adding or editing one meal in the plan.
// Works on a private copy ("draft") so nothing changes until Save is pressed.

"use client";

import { useState } from "react";
import type { FormEvent } from "react"
import type { PlannedMeal } from "@/lib/types";

type MealFormProps = {
    meal: PlannedMeal;
    onSave: (meal: PlannedMeal) => void;    //called with the finished meal
    onCancel: () => void;                   // called if the user backs out
};

const inputClass = "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-normal";

export default function MealForm({ meal, onSave, onCancel }: MealFormProps) {
    const [draft, setDraft] = useState(meal);
    const [error, setError] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault(); // stop the browser reloading the page
    

        if (draft.name.trim() === "") {
            setError("Give the meal a name");
            return;
        }   
        if (draft.time === "") {
            setError("Choose a time.");
            return;
        }
        if ([draft.calories, draft.protein, draft.carbs, draft.fat].some((n) => n < 0)) {
            setError("Numbers can't be negative")
            return;
        }

        onSave({ ...draft, name: draft.name.trim() });
    }

    return (
        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4 rounded-2xl bg-white p-5">
            <label className="text-sm font-semibold">
                Name
                <input
                    type="text"
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value})}
                    placeholder="e.g. Post-gym shake"
                    className={inputClass}
                />
            </label>
            <label className="text-sm font-semibold">
                Time
                <input
                    type="time"
                    value={draft.time}
                    onChange={(e) => setDraft({ ...draft, time: e.target.value })}
                    className={inputClass}
                />
            </label>
            <div className="grid grid-cols-2 gap-4">
                <label className="text-sm font-semibold">
                    Calories (Kcal)
                    <input
                        type="number"
                        min="0"
                        value={draft.calories === 0 ? "" : draft.calories}
                        placeholder="0"
                        onChange={(e) => setDraft({ ...draft, calories: Number(e.target.value) })}
                        className={inputClass}
                    />
                </label>
                <label className="text-sm font-semibold">
                    Protein (g)
                    <input
                        type="number"
                        min="0"
                        value={draft.protein === 0 ? "" : draft.protein}
                        placeholder="0"
                        onChange={(e) => setDraft({ ...draft, protein: Number(e.target.value) })} // takes in the new protein value the user enters and updates it
                        className={inputClass}
                    />
                </label>
                <label className="text-sm font-semibold">
                    Carbs (g)
                    <input
                        type="number"
                        min="0"
                        value={draft.carbs === 0 ? "" : draft.carbs}
                        placeholder="0"
                        onChange={(e) => setDraft({ ...draft, carbs: Number(e.target.value) })} // takes in the new protein value the user enters and updates it
                        className={inputClass}
                    />
                </label>
                <label className="text-sm font-semibold">
                    Fat (g)
                    <input
                        type="number"
                        min="0"
                        value={draft.fat === 0 ? "" : draft.fat}
                        placeholder="0"
                        onChange={(e) => setDraft({ ...draft, fat: Number(e.target.value) })} // takes in the new protein value the user enters and updates it
                        className={inputClass}
                    />
                </label>
            </div>

            {error && <p className="text-sm font-semibold text-red-700">{error}</p>}

            <div className="flex gap-3">
                <button type="submit" className="min-h-11 flex-1 rounded-xl bg-gray-900 font-bold text-white">
                    Save meal
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    className="min-h-11 rounded-xl border border-gray-300 px-4 font-semibold"
                >
                    Cancel
                </button>
            </div>
        </form>
    )
}