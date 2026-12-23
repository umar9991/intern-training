import { useState } from "react";

function MultipleCounter() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  function decrease() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5">
      <h1 className="text-3xl font-bold">
        Counter: {count}
      </h1>

      <div className="flex gap-3">
        <button
          onClick={decrease}
          className="bg-red-500 text-white px-5 py-2 rounded-lg"
        >
          Decrease
        </button>

        <button
          onClick={reset}
          className="bg-gray-600 text-white px-5 py-2 rounded-lg"
        >
          Reset
        </button>

        <button
          onClick={increase}
          className="bg-green-600 text-white px-5 py-2 rounded-lg"
        >
          Increase
        </button>
      </div>
    </div>
  );
}

export default MultipleCounter;