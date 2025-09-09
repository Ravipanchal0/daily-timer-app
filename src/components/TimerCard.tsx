import { IoClose } from "react-icons/io5";
import TimerBar from "./utils/TimerBar";
import {
  useTimerContext,
  type Timer as TimerProps,
} from "../store/timer-context";

const TimerCard = ({ title, duration, id }: TimerProps) => {
  const { removeTimer } = useTimerContext();

  return (
    <div className="relative w-full border border-blue-300 dark:border-slate-800 backdrop-blur-lg dark:bg-slate-950/50 bg-blue-100 p-4 rounded-md shadow-md">
      <button
        onClick={() => removeTimer(id)}
        className="absolute top-1 right-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors duration-150 cursor-pointer"
      >
        <IoClose size={22} />
      </button>
      <h1 className="text-md">{title}</h1>
      <TimerBar duration={duration} />
    </div>
  );
};

export default TimerCard;
