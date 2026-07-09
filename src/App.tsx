import axios from "axios";

import { useState, useEffect } from "react";

import Timer from "./components/Timer/Timer";
import Sidebar from "./components/Sidebar/Sidebar";

import type { Character } from "./types/character";

function App() {
  const [counter, setCounter] = useState<number>(() => {
    const item = localStorage.getItem("my_counter");

    if (item === null) {
      return 1;
    }

    return JSON.parse(item) as number;
  });
  const [character, setCharacter] = useState<Character | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  useEffect(() => {
    async function fetchCharacter() {
      try {
        const { data } = await axios.get<Character>(`https://swapi.info/api/people/${counter}`);
        setCharacter(data)
      } catch (error) {
        console.error(error)
      }
    }

    fetchCharacter();
  }, [counter]);

  useEffect(() => {
    localStorage.setItem("my_counter", JSON.stringify(counter));
  }, [counter]);

  const handleIncrement = () => {
    setCounter((prevCounter) => prevCounter === 20 ? prevCounter : prevCounter + 1)
  }

  const handleDecrement = () => {
    setCounter((prevCounter) => prevCounter === 1 ? prevCounter : prevCounter - 1)
  }

  return (
    <div>
      <h1>Effect</h1>

      {/* <div>
        <button type="button" onClick={handleDecrement}>
          -
        </button>
        <span>{counter}</span>
        <button type="button" onClick={handleIncrement}>
          +
        </button>
      </div>
      <pre>
        {JSON.stringify(character, null, 2)}
      </pre> */}

      <button onClick={() => setIsSidebarOpen(true)}>OPEN SIDEBAR</button>

      {isSidebarOpen && (
        <Sidebar onClose={() => setIsSidebarOpen(false)}>
          <Timer />
        </Sidebar>
      )}
    </div>
  );
}

export default App;
