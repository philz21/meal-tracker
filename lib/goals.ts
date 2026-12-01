import type { ActivityLevel, Pace, Profile, Targets } from "./types";

const activityMultipliers: Record<ActivityLevel, number> = {
    light: 1.375,
    moderate: 1.55,
    very: 1.725,
}

const dailySurplus: Record<Pace, number> = {
    lean: 250,
    steady: 500,
    fast: 750,
};

export const defaultProfile: Profile = {
    sex: "male",
    age: 22,
    heightCm:203,
    weightKg:117,
    activity: "very",
    pace: "lean",
};

export function calculateTargets(profile: Profile): Targets {
    const bmr =
        10 * profile.weightKg + 
        6.25 * profile.heightCm -
        5 * profile.age +
        (profile.sex === "male" ? 5 : -161);

    const maintenance = bmr * activityMultipliers[profile.activity];
    const calories = Math.round((maintenance + dailySurplus[profile.pace]) / 50) * 50;
    
    const protein = Math.round(profile.weightKg * 1.8);
    const fat = Math.round((calories * 0.25) / 9);
    const carbs = Math.round((calories - protein * 4 - fat * 9) / 4)

    return { calories, protein, carbs, fat}

}