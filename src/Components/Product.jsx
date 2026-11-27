import "./Products.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";
import { useContext } from "react";
import { ShoppingCartContext } from "../Context/ShoppingCartContext";
// const Product = ({ product, setCartItems }) => {
const Product = ({ product }) => {
  const { setCartItems } = useContext(ShoppingCartContext);
  const handleClick = () => {
    toast("تم إضافة المنتج");
    setCartItems((prev) => [...prev, product]);
  };
  return (
    <div className="product-cart">
      <img src={product.image} alt={product.title} className="product-image" />
      <h3 className="product-title">{product.title}</h3>
      <p className="product-rate">
        <FontAwesomeIcon icon={faStar} />
        {product.rate}
      </p>
      <p className="product-price">${product.price}</p>
      <button type="button" onClick={handleClick}>
        Add To Cart
      </button>
    </div>
  );
};

export default Product;
