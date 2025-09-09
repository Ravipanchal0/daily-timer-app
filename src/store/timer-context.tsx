import { createContext, useContext, useReducer } from "react";

export type Timer = {
  title: string;
  duration: number;
  id: string;
};

type TimersState = {
  isRunning: boolean;
  timers: Timer[];
};

const initialState: TimersState = {
  isRunning: false,
  timers: [],
};

type TimerContextType = TimersState & {
  addTimer: (timerData: Timer) => void;
  removeTimer: (id: string) => void;
  stopTimers: () => void;
  startTimers: () => void;
};

const TimerContext = createContext<TimerContextType | null>(null);

// Custom hook to use the TimerContext
export function useTimerContext() {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error(
      "useTimerContext must be used within a TimerContextProvider"
    );
  }
  return context;
}

// Provider component
type TimerContextProviderProps = {
  children: React.ReactNode;
};

type StartTimerAction = {
  type: "START_TIMERS";
};

type StopTimerAction = {
  type: "STOP_TIMERS";
};

type AddTimerAction = {
  type: "ADD_TIMER";
  payload: Timer;
};
type RemoveTimerAction = {
  type: "REMOVE_TIMER";
  payload: { id: string };
};

type Action =
  | StartTimerAction
  | StopTimerAction
  | AddTimerAction
  | RemoveTimerAction;

function timerReducer(state: TimersState, action: Action): TimersState {
  switch (action.type) {
    case "ADD_TIMER":
      // Logic to add a new timer
      return {
        ...state,
        timers: [...state.timers, action.payload],
      };
    case "REMOVE_TIMER":
      // Logic to remove a timer
      return {
        ...state,
        timers: state.timers.filter((timer) => timer.id !== action.payload.id),
      };
    case "START_TIMERS":
      return {
        ...state,
        isRunning: true,
      };
    case "STOP_TIMERS":
      return {
        ...state,
        isRunning: false,
      };
    default:
      return state;
  }
}

export default function TimerContextProvider({
  children,
}: TimerContextProviderProps) {
  const [timerState, dispatch] = useReducer(timerReducer, initialState);

  const TimerContextValue: TimerContextType = {
    isRunning: timerState.isRunning,
    timers: timerState.timers,
    addTimer: (timerData) => {
      dispatch({ type: "ADD_TIMER", payload: timerData });
    },
    removeTimer: (id: string) => {
      dispatch({ type: "REMOVE_TIMER", payload: { id } });
    },
    stopTimers: () => {
      dispatch({ type: "STOP_TIMERS" });
    },
    startTimers: () => {
      dispatch({ type: "START_TIMERS" });
    },
  };
  return (
    <TimerContext.Provider value={TimerContextValue}>
      {children}
    </TimerContext.Provider>
  );
}
