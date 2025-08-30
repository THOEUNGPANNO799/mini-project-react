import React, { useContext } from "react";
import { ShopContext } from "../ShopContext/ShopContext";
import { Link } from "react-router-dom";
import "./ProductList.css"; 

const ProductList = () => {
    const { filteredProducts, addToCart } = useContext(ShopContext);

    return (
        <div className="product_list">
            <h2>Product List</h2>
            <div className="product_grid">
                {filteredProducts && filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => {
                        const { id, image, title, price } = product;
                        return (
                            <div className="product_card" key={id}>
                                <Link to={`/product/${id}`}>
                                    <img
                                        src={image || "/default-image.jpg"}
                                        alt={title || "Product"}
                                        className="product_image"
                                    />
                                    <div className="product_info">
                                        <h3>{title}</h3>
                                        <p>${parseFloat(price).toFixed(2)}</p>
                                    </div>
                                </Link>
                                <button
                                    className="add-to-cart"
                                    onClick={() => addToCart(product, id)}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        );
                    })
                ) : (
                    <p>No products to display at the moment.</p>
                )}
            </div>
        </div>
    );
};

export default ProductList;
