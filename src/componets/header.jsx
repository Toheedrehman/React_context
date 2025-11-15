import React from "react";
import New_button from "./button";
function New_Header({counter}){
    return(
        <div>
            <New_button counter={counter} />

            <h2>This is child and the is parent value {counter} </h2>
        </div>
    )
}
export default New_Header;