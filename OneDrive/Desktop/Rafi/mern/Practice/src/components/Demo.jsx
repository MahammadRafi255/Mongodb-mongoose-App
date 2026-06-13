function Demo(){
    function Message(){
        alert("Button Clicked");
    }
    return (
        <>
        <button onClick={Message}>Submit</button>
        </>
    )
}
export default Demo;