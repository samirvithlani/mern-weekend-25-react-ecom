import React from "react";
import { Outlet } from "react-router-dom";

export const HeaderComponnet = () => {
  return (
    <div>
      <div className="bg-red-500 text-white text-4xl p-10">
        Tailwind v4 is working 🔥
      </div>
      <div className="bg-primary">
        <h1>HELLO</h1>
      </div>

      <Outlet />
    </div>
  );
};
