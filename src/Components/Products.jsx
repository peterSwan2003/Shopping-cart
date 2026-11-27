import "./Products.css";
import Product from "./Product";
const Products = ({ products, setCartItems }) => {
  return (
    <div className="products-container">
      {products.map((product) => {
        return (
          <div key={product.id}>
            <Product product={product} setCartItems={setCartItems} />
          </div>
        );
      })}
    </div>
  );
};

export default Products;
