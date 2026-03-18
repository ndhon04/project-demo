import "./Stores.scss";
import StoresBanner from "./StoresBanner/StoresBanner";
import StoresCategory from "./StoresCategory/StoresCategory";
import useFetch from "../../Hooks/useFetch";

export default function Stores() {
  const categories = useFetch("/api/categories?populate=*");

  return (
    <>
      <StoresBanner />
      <StoresCategory categories={categories} />
    </>
  );
}
