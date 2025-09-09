import Button from "./utils/Button";
import ThemeToggle from "./utils/ThemeToggle";
import { useTimerContext } from "../store/timer-context";

const Header = () => {
  const contextValue = useTimerContext();
  return (
    <div className="flex justify-between items-center mb-10">
      <div className="logo">
        <h1 className="text-3xl font-bold">Daily Timer</h1>
        <p className="time text-xs dark:text-slate-300 text-slate-700 mt-2 flex gap-2">
          <span>{new Date().toDateString()}</span>
          <span>
            {new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </p>
      </div>
      <div className="actions flex gap-6">
        <Button
          onClick={
            contextValue.isRunning
              ? contextValue.stopTimers
              : contextValue.startTimers
          }
          className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-1.5 rounded font-semibold tracking-wide cursor-pointer transition-all duration-150 shadow-md"
        >
          {contextValue.isRunning ? "Stop" : "Start"} Timer
        </Button>
        {/* ThemeToggle */}
        <ThemeToggle />
      </div>
    </div>
  );
};

export default Header;
