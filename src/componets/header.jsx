import React, { useContext } from "react";
import New_button from "./button";
import { countercontext } from "./createcontext";
function New_Header(){
    const count=useContext(countercontext)
    return(
        <div>
            
            <New_button cou={count}  />

            <h2>This is child and the is parent value {count} </h2>
        </div>
    )
}
export default New_Header;