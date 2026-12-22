"use client";

import React, { useState } from "react";

function Healthcheck() {
  let [res, setRes] = useState(null);

  const Healthcheck = async (e) => {
    try {
      let res = await fetch("/api/healthcheck", {
        method: "GET",
      });
      if (res.ok) {
        const Response = await res.json();
        setRes(Response.message);
      }
    } catch (error) {
      setRes(error);
    }
  };

  return (
    <>
      <div>
        <button
          className="bg-amber-300 p-2 m-5 rounded-2xl"
          onClick={() => {
            Healthcheck();
          }}
        >
          Healthcheck api
        </button>
        <p>Response here :{res} </p>
      </div>
    </>
  );
}

export default Healthcheck;
