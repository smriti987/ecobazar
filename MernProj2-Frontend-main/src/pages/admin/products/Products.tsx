import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hooks"
import ProductTable from "./components/ProductTable"
import { fetchProducts } from "../../../store/adminProductSlice";

const Adminproducts = () => {
  const dispatch = useAppDispatch();
  const { products} = useAppSelector((store) => store.adminProducts)
  
  useEffect(() => {
    dispatch(fetchProducts())
  },[])
  return (
   <ProductTable products={products} />
  )
}

export default Adminproducts