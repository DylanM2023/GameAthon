import { useState } from "react";

const HomePage = () => {

    const [counter, setCounter] = useState(0)

    return ( 
    <>
        <h1>Home page</h1>
        <button onClick={()=>{setCounter(counter+1)}}>Count: {counter}</button>
    </> 
    );
};
 
export default HomePage;