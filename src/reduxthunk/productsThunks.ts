import axios from 'axios';
import { Dispatch } from 'redux';
import { ProductApiResponse } from '../interfaces/productApiResponse';
import {
  LOADING,
  ERROR,
  SET_PRODUCTS,
  SET_PRODUCT,
  ADD_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT
} from '../reduxthunk/Actions';


// 1. Fetch product list
export const fetchProducts = () => async (dispatch: Dispatch) => {
   
  dispatch({ type: LOADING });
  try {
    
    const res= await axios.get<{data: ProductApiResponse}>('http://localhost:8080/product');
    
    console.log("aftet fetcha call",res);
    dispatch({ type: SET_PRODUCTS, payload: res.data.data});
  } catch (err: any) {
    dispatch({ type: ERROR, payload: err.message || 'Unknown error' });
  }
};

// 2. Fetch product detail

export const deleteProductById = (id: number) => async (dispatch: Dispatch) => {
  dispatch({ type: LOADING });
  try {
    await axios.delete(`http://localhost:8080/product/${id}`);
    dispatch({ type: DELETE_PRODUCT, payload: id });  // Just pass the ID to remove it from store
  } catch (err: any) {
    dispatch({ type: ERROR, payload: err.message || 'Unknown error' });
  }
};

// 3. Add product (admin only)
export const addProduct = (newProduct: Omit<ProductApiResponse, 'id'>) => async (dispatch: Dispatch) => {
  dispatch({ type: LOADING });
  try {
    const { data } = await axios.post('http://localhost:8080/product', newProduct, {
      headers: { 'Content-Type': 'application/json' },
    });

    console.log()
    dispatch({ type: ADD_PRODUCT, payload: data });
  } catch (err: any) {
    dispatch({ type: ERROR, payload: err.message || 'Unknown error' });
  }
};

// 4. Edit product (admin only)
export const editProduct = (updatedProduct: ProductApiResponse) => async (dispatch: Dispatch) => {
  dispatch({ type: LOADING });
  try {
    const { data } = await axios.put(`url`, {
      headers: { 'Content-Type': 'application/json' },
    });
    dispatch({ type: UPDATE_PRODUCT, payload: data });
  } catch (err: any) {
    dispatch({ type: ERROR, payload: err.message || 'Unknown error' });
  }
};
