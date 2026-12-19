import Alert from "@/custom_components/Alert";
import ProductNames from "@/custom_components/ProductNames";
import RenderInfo from "@/custom_components/RenderInfo";
import TextLink from "@/custom_components/TextLink";
import { api, getErrorMessages } from "@/lib/api";
import type { Product, ProductListResponse } from "@/types/product";

// Never cached: the server runs this page again for every request.
export const dynamic = "force-dynamic";

export default async function SsrPage() {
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
      <h1 className="text-4xl font-bold">Server-Side Rendering</h1>
      <RenderInfo label="Rendered on the server at" />
      {errors.length > 0 ? <Alert messages={errors} /> : <ProductNames products={products} />}
    </>
  );
}
