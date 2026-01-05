import { useState } from "react";

const SwitcherFour = () => {
  const [enabled, setEnabled] = useState<boolean>(false);

  return (
    <div>
      <label htmlFor="toggle4" className="flex cursor-pointer select-none items-center">
        <div className="relative">
          <input type="checkbox" id="toggle4" className="sr-only" onChange={() => setEnabled(!enabled)} checked={enabled} />
          {/* Background toggle: grey when off, orange when on */}
          <div className={`block h-7 w-12 rounded-full transition-colors ${enabled ? "bg-primary" : "bg-gray-300"}`}></div>
          {/* Handle toggle */}
          <div className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white transition-transform ${enabled && "translate-x-full"}`}></div>
        </div>
      </label>
    </div>
  );
};

export default SwitcherFour;
