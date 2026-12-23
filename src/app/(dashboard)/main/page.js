import React from "react";
import FocusTimer from "@/app/components/FocusTimer";

function Main() {
  return (
    <>
      <div className="bg-red-500   rounded-2xl flex-1 flex  items-center justify-center">
        <div className="bg-blue-600 flex justify-center items-baseline pt-5 w-200 rounded-2xl">
           <FocusTimer/>
        </div>
      </div>
    </>
  );
}

export default Main;
