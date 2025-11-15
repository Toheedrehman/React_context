import React, { useState } from "react";
import New_Header from "./header";

function New_state(props){
    const [counter,setcounter]=useState(0)
    return(
        <div>
            <New_Header counter={counter} />
            
            <h1>{counter}</h1>
        <button onClick={()=> setcounter(counter+1)}>click here to update the state</button>
        </div>
    )
}
 export default New_state;