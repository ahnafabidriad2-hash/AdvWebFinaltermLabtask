import { products } from "@/data/products";

export default function HomePage() {
  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.isActive).length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <>
      <h1>Product Inventory</h1>
      <p>Keep track of every product, price and stock level.</p>
      <ul>
        <li>Total products: {totalProducts}</li>
        <li>Active products: {activeProducts}</li>
        <li>Total stock: {totalStock}</li>
      </ul>
    </>
  );
}
