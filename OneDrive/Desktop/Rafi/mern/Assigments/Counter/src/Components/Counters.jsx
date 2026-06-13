import {useState} from "react";

function Counter(){
    const [count, setCount] = useState(0);

    return (
        <>
        <h2>Assignment 5 - Counter app & theme<br/><br/> management</h2>
        <p>Count : {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
        </>
    )

}
export default Counter;
