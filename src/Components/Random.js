import React, { useState, useEffect } from "react";
import Spinner from "./Spinner";
import useGif from "../Hooks/useGif";

const Random = () => {
  const { gif, loadingState, fetchData } = useGif();

  return (
    <div className="bg-green-400 w-[48%] flex justify-center rounded-xl  border-[2px] border-slate-600  flex-col py-5 gap-4 min-h-[250px]">
      <h1 className="underline font-bold text-2xl text-center">A Random GIF</h1>
      {loadingState ? (
        <Spinner />
      ) : (
        <img src={gif} width="450" className="mx-auto" />
      )}
      <button
        className="bg-green-200 w-[85%] mx-auto py-2 rounded-md font-bold hover:bg-green-100 transition-all 1s"
        onClick={() => fetchData()}
      >
        GENERATE
      </button>
    </div>
  );
};

export default Random;
