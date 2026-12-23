import { useState } from "react";
import "./App.css";
import Clock from "./Components/Clock";
import Counter from "./Components/Counter";
import RenderDemo from "./Components/RenderDemo";
import EventDemo from "./Components/EventDemo";
import RenderInspector from "./Components/RenderInspector";

function App() {
  return (
    <div>
      <Counter />
      <hr />
      <Clock />
      <hr />
      <RenderDemo />
      <hr />
      <EventDemo />
      <hr />
      <RenderInspector />

    </div>
  );
}

export default App;