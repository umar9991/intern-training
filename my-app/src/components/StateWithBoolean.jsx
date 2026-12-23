import { useState } from "react";

function StateWithBoolean() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5">

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        className="border p-3 rounded-lg"
      />

      <button
        onClick={() => setShowPassword(!showPassword)}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        {showPassword ? "Hide Password" : "Show Password"}
      </button>

    </div>
  );
}

export default StateWithBoolean;