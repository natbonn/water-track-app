import { useState, useEffect } from "react";

type WaterState = {
  completedGlasses: number[];
  lastAction: string;
  time: string;
};

const initialGlasses = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  title: `Ποτήρι ${index + 1}`,
}));

export const useWaterTracker = () => {

  const [state, setState] = useState<WaterState>({
    completedGlasses: [],
    lastAction: "",
    time: ""
  });

  const getCurrentTime = () => new Date().toLocaleTimeString();

  const toggleGlass = (id: number) => {

    const isCompleted = state.completedGlasses.includes(id);

    setState({
      completedGlasses: isCompleted
          ? state.completedGlasses.filter(glassId => glassId !== id)
          : [...state.completedGlasses, id],

      lastAction: isCompleted ? "Removed" : "Added",
      time: getCurrentTime()
    });
  };

  const reset = () => {
    setState({
      completedGlasses: [],
      lastAction: "Reset",
      time: getCurrentTime()
    });
  };

  useEffect(() => {
    document.title = `${state.completedGlasses.length}/10 - Water Tracker`;
  }, [state.completedGlasses]);

  return {
    glasses: initialGlasses,
    completedGlasses: state.completedGlasses,
    completedCount: state.completedGlasses.length,
    lastAction: state.lastAction,
    time: state.time,
    toggleGlass,
    reset
  };
};