import "./ThemeManagement.css";
import { useState } from "react";

function ThemeManagement(){
const [theme, setTheme] = useState("light");
const toggleTheme = () => {
    if (theme === "light"){
        setTheme("dark");
    } else {
        setTheme("light");
    }
};

    return (
        <>
        <div className={theme}>
        <div className="card">
            <h1>Theme Management</h1>     
            <p>Current theme: {theme}</p>
        <button onClick={toggleTheme}>Toggle Theme</button>
        </div>
        </div>
        </>
    )
}
export default ThemeManagement;