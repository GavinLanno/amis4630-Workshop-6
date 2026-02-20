import { events } from "./data/events";
import { EventList } from "./components/EventList";
// @ts-expect-error | It works during runtime and the file pathing is correct
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>OSU Event Finder</h1>
      <EventList events={events} />
    </div>
  );
}

export default App;
