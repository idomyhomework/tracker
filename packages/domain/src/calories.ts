export type SetEffort =
  | { kind: "reps"; reps: number }
  | { kind: "timed"; seconds: number };

const SECONDS_PER_REP = 3;

export function estimateSetCalories(
  met: number,
  bodyWeightKg: number,
  effort: SetEffort,
): number {
  const seconds =
    effort.kind === "reps" ? effort.reps * SECONDS_PER_REP : effort.seconds;
  const kcal = (met * bodyWeightKg * seconds) / 3600;
  return Math.round(kcal * 10) / 10;
}
