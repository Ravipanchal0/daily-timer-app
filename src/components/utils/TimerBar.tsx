import { useEffect, useRef, useState } from "react";
import { useTimerContext } from "../../store/timer-context";

interface TimerBarProps {
  duration: number; // in seconds
}

const TimerBar = ({ duration }: TimerBarProps) => {
  const { isRunning } = useTimerContext();
  const [remainingTime, setRemainingTime] = useState(duration * 1000);
  const intervalRef = useRef<number | null>(null);

  // Clear timer when finished
  if (remainingTime <= 0 && intervalRef.current) {
    clearInterval(intervalRef.current);
  }

  // Start / stop timer
  useEffect(() => {
    let interval: number;
    if (isRunning) {
      interval = setInterval(() => {
        setRemainingTime((prev) => Math.max(prev - 50, 0));
      }, 50);
      intervalRef.current = interval;
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formattedTime = (remainingTime / 1000).toFixed(2);

  // Calculate width percentage
  const progressPercent = (remainingTime / (duration * 1000)) * 100;

  return (
    <div className="mt-3 w-full flex items-center justify-center gap-2">
      <div className="w-full bg-gray-400 rounded-full h-3 dark:bg-gray-700">
        <div
          className="bg-gradient-to-r from-sky-500 to-indigo-600 h-full rounded-full transition-all duration-100"
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>
      <div className="w-1/6 remaining-time font-semibold text-lg dark:text-slate-300 text-slate-900 mb-0.5">
        {formattedTime}
      </div>
    </div>
  );
};

export default TimerBar;
