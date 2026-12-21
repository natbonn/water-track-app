import { useWaterTracker } from "../hooks/useWaterTracker";
import { WaterGlass } from "../components/WaterGlass";
import { ProgressBar } from "../components/ProgressBar";

export const WaterTracker = () => {
  const {
    glasses,
    completedGlasses,
    completedCount,
    toggleGlass,
    reset
  } = useWaterTracker();

  const goal = 10;

  return (
      <div className="min-h-screen bg-wt-aqua p-8">
        <div className="mx-auto max-w-md text-center">

          <h1 className="mb-6 text-3xl font-bold text-wt-dark-blue">
            💧 Water Tracker
          </h1>

          <ProgressBar count={completedCount} goal={goal} />

          <div className="my-8 grid grid-cols-5 gap-3">
            {glasses.map((glass) => (
                <WaterGlass
                    key={glass.id}
                    filled={completedGlasses.includes(glass.id)}
                    onClick={() => toggleGlass(glass.id)}
                />
            ))}
          </div>

          <button
              type="button"
              onClick={reset}
              className="rounded-lg bg-wt-ocean px-6 py-2 font-bold text-white hover:bg-wt-dark-blue"
          >
            Reset
          </button>

        </div>
      </div>
  );
};
