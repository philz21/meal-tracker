export type PlannedMeal = {
    id: string;
    name: string;
    time: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;

};

export type Meal = PlannedMeal & {
    logged: boolean
};

export type Targets = {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
};

export type Sex = "male" | "female";
export type ActivityLevel = "light" | "moderate" | "very";
export type Pace = "lean" | "steady" | "fast";

export type Profile = {
    sex: Sex;
    age: number;
    heightCm: number;
    weightKg: number;
    activity: ActivityLevel;
    pace: Pace;
};