import { useTimerContext } from "../store/timer-context";
import TimerCard from "./TimerCard";

const Timers = () => {
  const { timers } = useTimerContext();

  return (
    <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 overflow-y-auto max-h-64">
      {timers.length === 0 ? (
        <li>No timers available</li>
      ) : (
        timers.map((timer) => (
          <li key={timer.id}>
            <TimerCard {...timer} />
          </li>
        ))
      )}
    </ul>
  );
};

export default Timers;
