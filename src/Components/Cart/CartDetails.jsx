import React, { useContext } from "react";
import { ShopContext } from "../ShopContext/ShopContext";
import { FiTrash2 } from "react-icons/fi";
import { IoMdRemove } from "react-icons/io";
import { IoAdd } from "react-icons/io5";

const CartDetails = ({ item }) => {
  // Destructure item
  const { id, title, price, image, amount } = item;

  // Extract necessary functions from ShopContext
  const { removeFromCart, increaseAmount, decreaseAmount } =
    useContext(ShopContext);

  return (
    <div className="cart_item">
      <div className="product_detail">
        <img src={image} alt={title} />
        <div className="product_info">
          <h3>{title}</h3>
          <div onClick={() => removeFromCart(id)} className="cart_item_remove">
            <FiTrash2 /> Remove
          </div>
        </div>
      </div>
      <div className="quantity">
        <button onClick={() => decreaseAmount(id)} className="quantity_button">
          <IoMdRemove />
        </button>
        <span>{amount}</span>
        <button onClick={() => increaseAmount(id)} className="quantity_button">
          <IoAdd />
        </button>
      </div>
      <div className="price">${parseFloat(price).toFixed(2)}</div>
      <div className="total">
        {`$${parseFloat(price * amount).toFixed(2)}`}
      </div>
    </div>
  );
};

export default CartDetails;
