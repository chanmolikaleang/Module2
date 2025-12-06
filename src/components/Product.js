import React, { useState, useEffect } from 'react'

function Product() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        //console.log("init ...");
        const apiUrl = 'https://fakestoreapi.com/products';

        fetch(apiUrl)
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                console.log(data);
                setIsLoading(false);
            })
    }, []);
    const lstProducts = products.map((product) =>
        <>
            <div class="card col-md-3">
                <img src={product.image} class="card-img-top" alt="..."/>
                    <div class="card-body">
                        <h5 class="card-title">{product.title}</h5>
                        <p class="card-text">{product.description}</p>
                        <a href="#" class="btn btn-primary">Go somewhere</a>
                    </div>
            </div>
        </>);

        if(isLoading){
            return <div className='text-center'>Loading...</div>;
        }
    
    return (
        <div className='row'>
            {lstProducts}
        </div>
    )
}

export default Product
