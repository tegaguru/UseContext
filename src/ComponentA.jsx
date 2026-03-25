import React, {useState, useContext} from 'react'
import { UserContext } from './App';
import ComponentB from './ComponentB';



function ComponentA(){

    const user = useContext(UserContext);

    return(
        <div className="box">
            <h1>ComponentA</h1>
            <h2>{`Hello ${user}`}</h2>
            <ComponentB/>
            
            
        </div>
    )
}
export default ComponentA;