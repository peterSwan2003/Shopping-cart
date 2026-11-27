import "./Products.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
const Cartiteme = ({ CartIteme }) => {
  return (
    <div className="cart-item">
      <img src={CartIteme.image} className="CartIteme-image" />
      <h3 className="CartIteme-title">{CartIteme.title}</h3>
      <p className="CartIteme-rate">
        <FontAwesomeIcon icon={faStar} />
        {CartIteme.rate}
      </p>
      <p className="product-price">${CartIteme.price}</p>
    </div>
  );
};

export default Cartiteme;
