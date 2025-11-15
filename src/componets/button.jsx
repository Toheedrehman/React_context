import React, { useContext } from "react";
import New_componets from "./componets1";
import { countercontext } from "./createcontext";
function New_button(){
    const count=useContext(countercontext)
    return(
        <div>
            <New_componets />
            <button>this is button  has the value= {count}</button>
        </div>
    )
}

export default New_button;