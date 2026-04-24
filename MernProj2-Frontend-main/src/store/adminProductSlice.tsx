import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Status } from "../globals/types/type";
import { AppDispatch } from "./store";
import { APIWITHTOKEN } from "../http";

export interface IProduct{
    id?: string,
    productName: string,
    productPrice: number,
    productTotalStock: number,
    productDescription: string,
    discount: number,
    productImageUrl?: string,
    createdAt?: Date,
    updatedAt?: Date,
    categoryId?:string,
    
    category?: {
        categoryName:string
    
    }
    
    
}

interface IInitialState
{
    products: IProduct[],
    status:Status
}

const initialState: IInitialState={
    products: [],
    status: Status.LOADING
    
}
const AdminProductSlice = createSlice({
  name: "adminProduct",
  initialState,
  reducers: {
    setStatus(state: IInitialState, action: PayloadAction<Status>) {
      state.status = action.payload;
    },
    setProducts(state: IInitialState, action: PayloadAction<IProduct[]>) {
      state.products = action.payload;
    },
    addProduct(state: IInitialState, action: PayloadAction<IProduct>) {
      state.products.push(action.payload);
      },
      resetStatus(status: IInitialState) {
          status.status = Status.LOADING;
        },
  },
});

export const { setStatus, setProducts, addProduct, resetStatus } =
  AdminProductSlice.actions;
export default AdminProductSlice.reducer;

export function fetchProducts() {
    return async function fetchProductsThunk(dispatch: AppDispatch) { 
        const response =await APIWITHTOKEN.get('/product');
        try {
          if (response.status == 200) {
            dispatch(setStatus(Status.SUCCESS));
            dispatch(setProducts(response.data.data));
          } else {
            dispatch(setStatus(Status.ERROR));
          }
        } catch {
          dispatch(setStatus(Status.ERROR));
        }
    }
}

export function addProducts(data:IProduct) {
  return async function fetchProductsThunk(dispatch: AppDispatch) {
      const response = await APIWITHTOKEN.post("/product",data, {
          headers: {
       'Content-Type': 'multipart/form-data',
          },
          
    });
    try {
      if (response.status == 200) {
        dispatch(setStatus(Status.SUCCESS));
        dispatch(addProduct(response.data.data));
      } else {
        dispatch(setStatus(Status.ERROR));
      }
    } catch {
      dispatch(setStatus(Status.ERROR));
    }
  };
}

