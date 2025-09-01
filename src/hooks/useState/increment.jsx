import React, { useState } from 'react'

export default function Increment() {
    const [ count,setCount ] = useState(0)
    console.log(count)


    // const increment = () =>{
    //     setCount (count+1);
    // }
    // const decrement = () =>{
    //     setCount (count-1);
    // }

       const increment = () => {
       if(count>=10){
           alert("Count Completed")
        }else{
            setCount(count + 1)
        }
    };

    const decrement = () => {
        if(count <= 0){
            alert("Start your count")
        }else{
            setCount(count - 1)
        }
    };


    return (
        <>
        <h1>{count}</h1>
         <button onClick = {increment}>+</button>  
        <button onClick = {decrement}>-</button>
        </>
    );
}