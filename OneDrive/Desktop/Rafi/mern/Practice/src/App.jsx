import Student from "./components/Student";
import Product from "./components/Product";
import UseState from "./components/UseState";
import Demo from "./components/Demo";
import UseEffect from "./components/UseEffect";
import Counter from "./components/Counter";
import FocusInput from "./components/FocusInput";

import { UserContext } from "./ContextAPI/UserContext";
import Home from "./ContextAPI/Home";

import { increment, decrement } from "./Redux/CounterSlice";
import { useSelector, useDispatch } from "react-redux";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const user = { name: "Rafi" };
  return (
    <>
      <div style={{ padding: 24, background: "#f9fafb", border: "1px solid #ddd", marginBottom: 32 }}>
        <UserContext.Provider value={user}>
          <Home />
        </UserContext.Provider>
      </div>

      <Student />
      <Product Name="Laptop" Price={1000} Brand="Dell" />
      <UseState />
      <Demo />
      <UseEffect />
      <Counter />
      <FocusInput />

      <h1>Counter: {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
    </>
  );
}

export default App;