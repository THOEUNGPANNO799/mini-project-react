import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { productsData } from '../../data';
import './ProductDetails.css';
import { ShopContext } from '../../Components/ShopContext/ShopContext';

const ProductDetails = () => {
    const { addToCart } = useContext(ShopContext);

    // Get product id from URL
    const { id } = useParams();

    // Get product based on id
    const product = productsData.find(product => product.id === Number(id));

    // Check if product is found
    if (!product) {
        return <div>Product not found</div>;
    }

    return (
        <div>
            <div className="product_details">
                <div className="detail_left">
                    <img src={product.image} alt={product.title} />
                </div>
                <div className="detail_right">
                    <h3>{product.title}</h3>
                    <p className="Product_price">${product.price}</p>
                    <p className="desc">{product.description}</p>
                    <button onClick={() => addToCart(product, id)}>ADD TO CART</button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
