import React, { useState,useContext} from "react";
import New_Header from "./header";
import { countercontext } from "./createcontext";

function New_state(props){
    const [counter,setcounter]=useState(0)
    
    return(
        <div>
            <countercontext.Provider value={counter}>
                <New_Header counter={counter} />
            
            <h1>{counter}</h1>
        <button onClick={()=> setcounter(counter+1)}>click here to update the state</button>

                
            </countercontext.Provider>
           

            
            
        </div>
    )
}
 export default New_state;
