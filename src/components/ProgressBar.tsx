type ProgressBarProps = {
  count: number;
  goal: number;
};

export const ProgressBar = ({ count, goal }: ProgressBarProps) => {
  const safeGoal = Math.max(goal, 1);
  const safeCount = Math.min(Math.max(count, 0), safeGoal);
  const percentage = Math.round((safeCount / safeGoal) * 100);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between font-bold text-wt-dark-blue">
        <span>Πρόοδος</span>
        <span>{safeCount} / {safeGoal}</span>
      </div>

      <div
        role="progressbar"
        aria-label="Πρόοδος ημερήσιας κατανάλωσης νερού"
        aria-valuemin={0}
        aria-valuemax={safeGoal}
        aria-valuenow={safeCount}
        className="h-4 w-full overflow-hidden rounded-full bg-white"
      >
        <div
          className="h-full rounded-full bg-wt-ocean transition-[width] duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};