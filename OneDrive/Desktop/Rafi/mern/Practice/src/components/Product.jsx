function Product(props){
    return(
        <>
        <h4>{props.Name}</h4>
        <p>Price: {props.Price}</p>
        <p>Brand: {props.Brand}</p>
        </>
    );
}

export default Product;