"use client";

import { useState } from "react";
import { Switch } from "@headlessui/react";

const ToggleBtn = ({ screenReader = "Toogle" }) => {
  const [enabled, setEnabled] = useState(false);
  return (
    <Switch
      checked={enabled}
      onChange={setEnabled}
      className="group relative inline-flex h-[18px] w-[32px] shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[#f6f6f6] transition-colors duration-200 ease-in-out focus:outline-none  data-[checked]:bg-brand-pry"
    >
      <span className="sr-only">{screenReader}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none inline-block size-[14px] transform rounded-full bg-[#a2a2a2] shadow ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-[14px] group-data-[checked]:bg-white"
      />
    </Switch>
  );
};

export default ToggleBtn;
