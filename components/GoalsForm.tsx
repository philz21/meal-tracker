"use client"

import { useState } from "react";
import type { FormEvent } from "react";
import type { ActivityLevel, Pace, Profile, Sex } from "@/lib/types";
import { calculateTargets, defaultProfile } from "@/lib/goals";
import { loadProfile, saveProfile } from "@/lib/storage";

const inputClass = "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-normal";

export default function GoalsForm() {
    const [profile, setProfile] = useState<Profile>(() => loadProfile() ?? defaultProfile);
    const [saved, setSaved] = useState(false);

    const targets = calculateTargets(profile);

    function change(updated: Profile) {
        setProfile(updated);
        setSaved(false);
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        saveProfile(profile);
        setSaved(true)
    }

    return (
        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
            <section className="grid grid-cols-2 gap-4 rounded-2xl bg-white p-5">
                <label className="text-sm font-semibold">
                    Height (cm)
                    <input
                        type="number"
                        value={profile.heightCm === 0 ? "" : profile.heightCm}
                        placeholder="0"
                        onChange={(e) => change({ ...profile, heightCm: Number(e.target.value) })}
                        className={inputClass}
                    />
                </label>

                <label className="text-sm font-semibold">
                    Weight (kg)
                    <input
                        type="number"
                        value={profile.weightKg === 0 ? "" : profile.weightKg}
                        placeholder="0"
                        onChange={(e) => change({ ...profile, weightKg: Number(e.target.value) })}
                        className={inputClass}
                    />
                </label>
                
                < label className = "text-sm font-semibold" >
                    Age
                    < input
                        type = "number"
                        value = { profile.age === 0 ? "" : profile.age}
                        placeholder="0"
                        onChange = {(e) => change({ ...profile, age: Number(e.target.value) })}
                        className = { inputClass }
                    />
                </label>

                < label className = "text-sm font-semibold" >
                    Sex
                    < select
                        value = { profile.sex }
                        onChange = {(e) => change({ ...profile, sex: e.target.value as Sex })}
                        className = { inputClass }
                    >
                        <option value ="male" > Male </option>
                        <option value = "female" > Female </option>
                    </select>
                </label>

                < label className = "col-span-2 text-sm font-semibold" >
                    Activity
                    < select
                        value = { profile.activity }
                        onChange = {(e) => change({ ...profile, activity: e.target.value as ActivityLevel })}
                        className = { inputClass }
                    >
                        <option value="light" > Desk job + gym 1–2× a week </option>
                        < option value = "moderate" > Desk job + gym 4–5× a week </option>
                        < option value = "very" > Active job + gym 4–5× a week </option>
                    </select>
                </label>
                
                < label className = "col-span-2 text-sm font-semibold" >
                    Bulk pace
                    <select
                        value = { profile.pace }
                        onChange = {(e) => change({ ...profile, pace: e.target.value as Pace })}
                        className = { inputClass }
                    >
                        <option value="lean" > Lean(+0.25 kg a week) </option>
                        <option value = "steady" > Steady(+0.5 kg a week) </option>
                        <option value = "fast" > Fast(+0.75 kg a week) </option>
                    </select>
                </label>
            </section>

            <section className = "rounded-2xl bg-gray-900 p-5 text-white" >
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-300" >
                    Your daily targets
                </p>
                < p className = "mt-2 text-4xl font-bold text-lime-300" >
                    { targets.calories.toLocaleString("en-GB") } kcal
                </p>
                < div className = "mt-4 grid grid-cols-3 gap-2" >
                    <div className="rounded-xl bg-gray-800 p-3" >
                        <p className="text-lg font-bold" > { targets.protein } g </p>
                        <p className = "text-xs text-gray-300" > Protein </p>
                    </div>
                    <div className = "rounded-xl bg-gray-800 p-3" >
                        <p className="text-lg font-bold" > { targets.carbs } g </p>
                        <p className = "text-xs text-gray-300" > Carbs </p>
                    </div>
                    <div className = "rounded-xl bg-gray-800 p-3" >
                        <p className="text-lg font-bold" > { targets.fat } g </p>
                        <p className = "text-xs text-gray-300" > Fat </p>
                    </div>
                </div>
            </section>

            < button type = "submit" className = "min-h-12 rounded-xl bg-lime-300 font-bold text-gray-900" >
                { saved? "Saved ✓": "Save goals" }
            </button>
        </form>
    );
}
