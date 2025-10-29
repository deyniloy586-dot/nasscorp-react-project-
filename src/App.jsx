import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Allhtml from "../src/Components/Allhtml";

import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Allhtml />
    </>
  );
}

export default App;
