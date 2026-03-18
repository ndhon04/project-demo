import "./CategoryProducts.scss";
import { useParams } from "react-router-dom";
import Products from "./Products/Products";
import useFetch from "../../../Hooks/useFetch";

export default function CategoryProducts() {
  const { id } = useParams();

  const products = useFetch(
    `/api/products?populate=*&[filters][category][id]=${id}`
  );
  return (
    <div className="category-products">
      <h1>{products?.[0]?.attributes?.category?.data?.attributes?.Name}</h1>
      <Products products={products} />
    </div>
  );
}
