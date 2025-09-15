import React, { useState } from 'react';

const Counter = () => {
    const [count,setcount]= useState(0);

    const addHandle = () =>{
    // const newNumber = count+1;
        setcount(count+1);
    }

    const reduseHandle = ()=>{
        setcount(count - 1);

    }

    return (
        <div>
            <h1>Counter page</h1>
            <h2>Serial number:{count}</h2>
            <button onClick={addHandle}>Click Here for count</button>
            <h1>Reduse number:{count}</h1>
            <button onClick={reduseHandle}>click for reduse</button>
        </div>
    );
};

export default Counter;