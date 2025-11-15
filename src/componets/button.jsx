import React from "react";
import New_componets from "./componets1";
function New_button({counter}){
    return(
        <div>
            <New_componets counter={counter}/>
            <button>this is button  has the value= {counter}</button>
        </div>
    )
}

export default New_button;