// consume data
import { useContext } from "react";
import { UserContext } from "./UserContext";


function Home() {
    const user = useContext(UserContext);

    return ( 
    <h1>Welcome, {user.name}!</h1> 
    );
}
export default Home;