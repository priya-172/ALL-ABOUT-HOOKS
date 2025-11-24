import React, { useState } from 'react';

function countinitial(){
    console.log("usestate");
    return 4;
}

function APP(){
//Run One time when the components renders
//      const[count,setCount]=useState(()=>{
//         console.log("usestate");
//         return 4;
//      });
//Run everytime the components renders
 const[count,setCount]=useState(countinitial());
     const incrementCount=()=>{
        setCount(count+1);
     }
     const decrementCount=()=>{
        // setCount(count-1);
        // setCount(count-1);
        setCount(prevCount=>prevCount-1);
        setCount(prevCount=>prevCount-1);
     }
        return(
                <div>
                        <h1>{count}</h1>
                        <button onClick={incrementCount}>Increment</button>
                        <button onClick={decrementCount}>Decrement</button>
                </div>
        )
}

export default APP;