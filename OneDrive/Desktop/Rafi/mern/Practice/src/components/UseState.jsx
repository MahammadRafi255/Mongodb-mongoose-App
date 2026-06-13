import { useState } from "react";

function UseState() {
  const [user, setUser] = useState("");
  return (
    <div>
        <input type="text" onChange={(e) => setUser(e.target.value)} placeholder="Enter your name" />
    <h1>{user}</h1>
    </div>
  );
}
export default UseState;