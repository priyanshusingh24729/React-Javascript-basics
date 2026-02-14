import React, { useState } from "react";

const App = () => {

  const [title, settitle] = useState("");
  const [detail, setdetail] = useState("");

  const [task,settask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    
    const copyTask =[...task]
    console.log(copyTask);
    
    copyTask.push({title,detail})
    settask(copyTask)

    settitle('')
    setdetail('')
  };


  return (
    <div className="h-screen lg:flex  bg-black text-amber-50">
      <form


        onSubmit={(e) => {
          submitHandler(e);
        }}
        
        className="flex Hello  items-start flex gap-5  w-1/2 flex-col  p-10 "
      >
        <h1 className="text-3xl font-bold ">ADD Notes</h1>
        <input
          type="text"
          placeholder="Enter the heading"
          className="px-5 py-2 font-medium w-full border-2 rounded "
          value={title}
          onChange={(e)=>{
            settitle(e.target.value)
          }}
        />

        <textarea
          type="text"
          placeholder="Enter Details"
          className="px-5 w-full font-medium h-35 py-2 border-2 rounded"
          value={detail}
          onChange={(e)=>{
            setdetail(e.target.value)

          }}
        />

        <button className="bg-amber-50 active:bg-gray-900 w-full text-black px-5 py-2 rounded">
          Add notes
        </button>
      </form>
      <div  className=" lg:w-1/2 border-l p-10">
        <h1 className="text-3xl font-bold ">Recent Notes</h1>
        <div className=" flex-wrap flex gap-20 overflow-auto px-40 h-full mt-5">
          {task.map(function(elem){
            return  < div id="remove" className="h-100 w-100 rounded-2xl bg-cover px-30 py-17 text-black bg-[url('https://png.pngtree.com/png-clipart/20230120/original/pngtree-beautiful-aesthetic-pastel-sticky-notes-png-image_8924364.png')]">
              <h2 className="leading-tight text-xl font-bold">{elem.title}</h2>
              <p className="mt-4 leading-tight font-medium text-gray-700">{elem.detail}</p>
            </div>
          
          })}
          
          
        </div>
      </div>
    </div>
  );
};

export default App;
