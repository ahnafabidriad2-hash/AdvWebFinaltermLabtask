import ProductCard from "@/custom_components/ProductCard";
import { products } from "@/data/products";

export default function ProductsPage() {
  return (
    <>
      <h1>Products</h1>
      <div className="grid-products">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
