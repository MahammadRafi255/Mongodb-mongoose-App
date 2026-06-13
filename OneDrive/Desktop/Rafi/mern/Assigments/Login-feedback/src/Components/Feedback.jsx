import { useState } from "react";

function FeedbackForm() {
    const [feedback, setFeedback] = useState("");
    const [result, setResult] = useState("");

    const handleSubmit = () => {
        if (feedback.trim() !== "") {
            setResult("Thank you for your feedback!");
            setFeedback("");
        }
    };

    return (
        <>
        <h2>Assignment 2 - FeedbackForm <br /> Hooks ,State management, Event handling & functions</h2>
        <h1 style={{ fontSize: '2rem' }}>Feedback Form</h1>
            <textarea 
                rows="4"
                cols="30"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
            />
            <br />
            <button onClick={handleSubmit}>Submit</button>

            {result && <p>{result}</p>}
            <br />
        </>
    );
}

export default FeedbackForm;
