// src/redux/productsReducer.ts
import { Product } from '../interfaces/Product';
import {
  LOADING,
  ERROR,
  SET_PRODUCTS,
  SET_PRODUCT,
  ADD_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT
} from '../reduxthunk/Actions';


interface ProductsState {
  products: Product[];      // products list goes under 'data'
  loading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  products: [],
  loading: false,
  error: null,
};

export function productsReducer(
  state = initialState,
  action: { type: string; payload?: any }
): ProductsState {
  switch (action.type) {
    case LOADING:
      return { ...state, loading: true, error: null };
    case ERROR:
      return { ...state, loading: false, error: action.payload };
    case SET_PRODUCTS:
      return { ...state, loading: false, products: action.payload };
    case ADD_PRODUCT:
      return { ...state, loading: false, products: [...state.products, action.payload] };


      case DELETE_PRODUCT:
                return {
                  ...state,
                  loading: false,
                  products: state.products.filter(p => p.id !== action.payload),
                };

      
    case UPDATE_PRODUCT:
      const updatedData = state.products.map((p) =>
        p.id === action.payload.id ? action.payload : p
      );
      return {
        ...state,
        loading: false,
        products: updatedData,
      };
    default:
      return state;
  }
}
