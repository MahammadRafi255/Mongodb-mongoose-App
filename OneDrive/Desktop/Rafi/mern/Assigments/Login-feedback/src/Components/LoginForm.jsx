import { useState } from 'react';
import './LoginForm.css';

function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = () => {
        if (username === "" || password === "") {
            alert("Please fill all the fields");
        } else {
            alert(`Welcome, ${username}!`);
        }
    };

    return (
        <>
            <h1>Assignment 3 - Login Form</h1>
            <p>"This project covers React Components, JSX, useState Hook, State Management, Event Handling, Controlled Components, Form Handling, Conditional Validation, and CSS Styling."</p>
            <div className='container'>
                <div className='login-card'>
                    <h2>Login</h2>
                    <input 
                        type="text"
                        placeholder='Enter username'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <input 
                        type='password'
                        placeholder='Enter password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button onClick={handleSubmit}>Login</button>
                </div>
            </div>
        </>
    );
}

export default LoginForm;
