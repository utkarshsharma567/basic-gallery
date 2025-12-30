import React, { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const getdata = async () => {
    const data = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=30`
    );

    setUserData(data.data);
  };
  useEffect(() => {
    getdata();
  }, [index]);

  let printUserData = <h1 className="text-2xl  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ">Loading....</h1> ;
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
        <Card elem={elem}/>
        </div>
      );
    });
  }
  return (
    <div className="bg-slate-900 h-screen overflow-auto text-white">
      <div className="p-5">
        <div className="p-10 flex flex-wrap gap-3">{printUserData}</div>
      </div>
      <div className="flex items-center justify-center p-3 gap-2">
        <button
        style={{opacity:index == 1? 0.5 : 1}}
          className="bg-amber-600 px-4 py-2 rounded-md cursor-pointer font-bold active:scale-95 text-black"
          onClick={() => {
            if (index > 1) {//these is called pagination
              setIndex(index - 1);
              setUserData([]);
            }
          }}
        >
          Prev
        </button>
              <h1 className=" p-10 text-2xl">Page {index}</h1>

        <button
          className="bg-amber-600 px-4 py-2 rounded-md cursor-pointer font-bold active:scale-95 text-black"
          onClick={() => {//these is called pagination
            setIndex(index + 1);
            setUserData([]);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
