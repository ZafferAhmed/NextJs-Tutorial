import { getProducts } from "../prisma-db";
import ProductDetail from "./product-detail";

export interface Products {
  id: number;
  title: string;
  price: number;
  description: string | null;
}

const ProductsDBPage = async ({
  searchParams,
}: {
  searchParams: { query?: string };
}) => {
  const { query } = searchParams;
  const products: Products[] = await getProducts(query);

  return (
    <>
      <ProductDetail products={products} />
    </>
  );
};

export default ProductsDBPage;