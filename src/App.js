import "./App.css";
import Tag from "./Components/Tag";
import Random from "./Components/Random";

function App() {
  return (
    <div className="w-full min-h-screen flex bg-dotted flex-col items-center gap-11">
      <div className="bg-white w-[90%]  text-center h-[8%] rounded-xl mt-[50px] py-[13px] text-3xl font-bold">
        RANDOM GIFS
      </div>

      <Random />
      <Tag />
    </div>
  );
}

export default App;
