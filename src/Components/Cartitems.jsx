// import "./Products.css";
// import Cartiteme from "./Cartiteme";
// const Cartitems = ({ cartItems }) => {
//   return (
//     <div className="cart-item">
//       <h1 className="cart">Cart : {cartItems.length}</h1>
//       <ul>
//         {cartItems.map((CartIteme) => (
//           <Cartiteme key={CartIteme.id} CartIteme={CartIteme} />
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Cartitems;
import "./Products.css";
import Cartiteme from "./Cartiteme";
import { useContext } from "react";
import { ShoppingCartContext } from "../Context/ShoppingCartContext";
const Cartitems = () => {
  const { cartItems } = useContext(ShoppingCartContext);
  return (
    <div className="cart-item">
      <h1 className="cart">Cart : {cartItems.length}</h1>
      <ul>
        {cartItems.map((item) => (
          <Cartiteme key={item.id} CartIteme={item} />
        ))}
      </ul>
    </div>
  );
};

export default Cartitems;
