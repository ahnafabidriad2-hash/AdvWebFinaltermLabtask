import Alert from "@/custom_components/Alert";
import ProductNames from "@/custom_components/ProductNames";
import RenderInfo from "@/custom_components/RenderInfo";
import TextLink from "@/custom_components/TextLink";
import { api, getErrorMessages } from "@/lib/api";
import type { Product, ProductListResponse } from "@/types/product";

// Cached: the page is rendered once during the build and that HTML is reused.
export const dynamic = "force-static";

export default async function SsgPage() {
  let products: Product[] = [];
  let errors: string[] = [];

  try {
    const response = await api.get<ProductListResponse>("/products");
    products = response.data.data;
  } catch (error) {
    errors = getErrorMessages(error);
  }

  return (
    <>
      <TextLink href="/rendering">Back to rendering</TextLink>
      <h1 className="text-4xl font-bold">Static Site Generation</h1>
      <RenderInfo label="Generated during the build at" />
      {errors.length > 0 ? <Alert messages={errors} /> : <ProductNames products={products} />}
    </>
  );
}
