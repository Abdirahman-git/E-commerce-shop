import Header from "../components/Header";
import Product from "../components/Product";
import Searchingbar from "../components/Searchingbar";

function Products() {
  return (
    <div>
      <Header />
      <div className="pt-20">
         {/* The Product component already includes its own Searchingbar in the current implementation, but 
             keeping consistent with the design request. Let's make it look like a full page. */}
        <div className="max-w-6xl mx-auto">
          <Product />
        </div>
      </div>
    </div>
  );
}

export default Products;
