import Header from "./components/Header";
import AddTimer from "./components/AddTimer";
import Timers from "./components/Timers";
import TimerContextProvider from "./store/timer-context";

const App = () => {
  return (
    <TimerContextProvider>
      <main className="main-box">
        <Header />
        <AddTimer />
        <Timers />
      </main>
    </TimerContextProvider>
  );
};

export default App;
