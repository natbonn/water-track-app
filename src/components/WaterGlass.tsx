type WaterGlassProps = {
  filled: boolean;
  onClick: () => void;
};

export const WaterGlass = ({ filled, onClick }: WaterGlassProps) => {
  return (
      <button
          type="button"
          onClick={onClick}
          className={`
        flex h-16 w-16 items-center justify-center
        rounded-xl border-2 transition-all
        ${filled
              ? "bg-wt-ocean border-wt-dark-blue"
              : "bg-wt-aqua border-wt-ocean"
          }
      `}
      >
        <span className="text-3xl">💧</span>
      </button>
  );
};