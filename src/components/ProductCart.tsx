import { IoCartOutline } from "react-icons/io5"
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../store/addToCartSlice";
import type { dataArray } from "../types/apiResponseType"
import type { RootState } from "../store/store";

const ProductCard = ({product}: {product: dataArray}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartSelector = useSelector((state: RootState) => state.cart.items)

  // Function to add Product to cart
  const addProductToCart = (): void => {
    dispatch(addProduct(product));
    return;
  }
  // ---

  return (
    <div className="border relative border-gray-100 rounded-2xl cursor-pointer hover:scale-105 hover:shadow-2xl transition-all p-2 h-max">
        <img src={product.image} alt={product.title} className="bg-gray-100 aspect-square" onClick={() => navigate(`/products/${product.id}`)} />
        <h1 className="line-clamp-2 p-1 font-semibold">{product.title}</h1>
        <p className="my-1 text-lg text-gray-800 font-bold">${product.price}</p>
        {
          cartSelector.some((item: dataArray) => item.id === product.id)?
            <button disabled className="bg-red-300 px-3 py-2 text-lg rounded-md text-white w-full flex gap-2 items-center justify-center font-semibold">Added to cart</button>
            :
            <button onClick={addProductToCart} className="cursor-pointer bg-red-500 px-3 py-2 text-lg rounded-md text-white w-full flex gap-2 items-center justify-center font-semibold"><span><IoCartOutline className="h-6 w-6" /></span>Add to cart</button>
        }
    </div>
  )
}

export default ProductCard;
