import { useState } from "react";

function UseStateWithString() {
  const [name, setName] = useState("Umar");

  function changeName() {
    setName("Ahmed");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5">
      <h1 className="text-3xl font-bold">
        Student Name: {name}
      </h1>

      <button
        onClick={changeName}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Change Name
      </button>
    </div>
  );
}

export default UseStateWithString;