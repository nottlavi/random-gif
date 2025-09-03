import React, { useState, useEffect } from "react";

import Spinner from "./Spinner";
import useGif from "../Hooks/useGif";

const Tag = () => {
  const [text, setText] = useState("dog");

  function changeHandler(event) {
    setText(event.target.value);
    
  }

  const { gif, loadingState, fetchData } = useGif(text);

  return (
    <div className="bg-blue-400 w-[48%] flex justify-center rounded-xl  border-[2px] border-slate-600  flex-col py-5 gap-4 min-h-[250px]">
      <h1 className="underline font-bold text-2xl text-center">
        {" "}
        Random {text} GIF
      </h1>
      {loadingState ? (
        <Spinner />
      ) : (
        <img src={gif} width="450" className="mx-auto" />
      )}
      <input
        type="text"
        className="w-[85%] mx-auto h-10 rounded-lg text-center"
        onChange={changeHandler}
        value="dog"
      />
      <button
        className="bg-green-200 w-[85%] mx-auto py-2 rounded-md font-bold hover:bg-green-100 transition-all 1s"
        onClick={() => fetchData(text)}
      >
        GENERATE
      </button>
    </div>
  );
};

export default Tag;
