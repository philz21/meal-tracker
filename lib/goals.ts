// Works out daily calorie and macro targets from the user's stats.
// Pure functions only — no React, no browser — which makes them easy to test.


import type { ActivityLevel, Pace, Profile, Targets } from "./types";

// How much to multiply resting calories by, depending on how active you are
const activityMultipliers: Record<ActivityLevel, number> = {
    light: 1.375,
    moderate: 1.55,
    very: 1.725,
}

// Extra calories per day on top of maintenance, to gain weight.
const dailySurplus: Record<Pace, number> = {
    lean: 250,
    steady: 500,
    fast: 750,
};

// Starting values for the Goals form before anything has been saved
export const defaultProfile: Profile = {
    sex: "male",
    age: 22,
    heightCm: 203,
    weightKg: 117,
    activity: "moderate",
    pace: "lean",
};

/** Calculates daily calorie and macro targets from a profile. */
export function calculateTargets(profile: Profile): Targets {
    // 1. BMR: calories burned at rest (Mifflin-St Jeor formula)
    const bmr =
        10 * profile.weightKg +
        6.25 * profile.heightCm -
        5 * profile.age +
        (profile.sex === "male" ? 5 : -161);

    // 2. Maintenance: BMR adjusted for activity
    const maintenance = bmr * activityMultipliers[profile.activity];

    // 3. Target: maintenance + bulking surplus, rounded to the nearest 50
    const calories = Math.round((maintenance + dailySurplus[profile.pace]) / 50) * 50;

    const protein = Math.round(profile.weightKg * 1.8);
    const fat = Math.round((calories * 0.25) / 9);
    const carbs = Math.round((calories - protein * 4 - fat * 9) / 4)

    return { calories, protein, carbs, fat }

}