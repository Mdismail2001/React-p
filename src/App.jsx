import { useState } from 'react'



function App() {

  const [runs, setRuns] = useState(0);

  const handelClick1 = ()=>{
    const updateRuns = runs + 1;
    setRuns(updateRuns)
  };

  const handelClick2 = ()=>{
    const updateRuns = runs + 2;
    setRuns(updateRuns)
  };
  const handelClick3 =() =>{
    const updateRuns = runs+3
    setRuns(updateRuns)
  }
    const handelClick4 =() =>{
    const updateRuns = runs+4
    setRuns(updateRuns)
  }

  const handelClick5 =() =>{
    const updateRuns = runs+5
    setRuns(updateRuns)
  }

    const handelClick6 =() =>{
    const updateRuns = runs+6
    setRuns(updateRuns)
  }

  return (
    <>
    <h1>Ismail</h1>
    <h1>Scor:{runs}</h1>
    <button onClick={handelClick1}>For 1 Run</button>
    <button onClick={handelClick2}> For 2 Run</button>
    <button onClick={handelClick3}>For 3 Run</button>
    <button onClick={handelClick4}>For 4 Run</button>
    <button onClick={handelClick5}>For 5 Run</button>
    <button onClick={handelClick6}>For 6 Run</button>
    </>
  )
} 


export default App
