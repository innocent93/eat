/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-unused-vars */
// @ts-nocheck


import { createContext, useEffect, useState } from "react";
import {useNavigate} from "react-router-dom"
// import { food_list } from "../assets/assets";
import axios from 'axios'

export const StoreContext = createContext( null );
const navigate = useNavigate()

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});

  const url = "http://localhost:5000"
  const [token, setToken] = useState("")
  const [food_list, setFoodList] = useState([]);

  const addToCart = async (ItemId) => {
    if (!cartItems[ItemId]) {
      setCartItems((prev) => ({
        ...prev,
        [ItemId]: 1,
      }));
    } else {
      setCartItems((prev) => ({
        ...prev,
        [ItemId]: prev[ItemId] + 1,
      }));
    }
    if (token) {
      await axios.post(url+"/api/cart/add",{ItemId},{headers:{token}})
    }
  };

  const removeFromCart = async (ItemId) => {
    setCartItems((prev) => ({
      ...prev,
      [ItemId]: prev[ItemId] - 1,
    }));
       if (token) {
         await axios.post(
           url + "/api/cart/remove",
           { ItemId },
           { headers: { token } }
         );
       }
  };

  // useEffect(() => {
  //     console.log(cartItems);
  // },[cartItems])

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item);
        totalAmount += itemInfo.price * cartItems[item];
      }
    }
    console.log(totalAmount);
    return totalAmount;
  }

  //fetch food list
  const fetchFoodList = async () => {
    const response = await axios.get(url + "/api/food/list")
    setFoodList(response.data.data)
  }

  //load cartdata when we login
  const loadCartData = async (token) => {
    const response = await axios.post(url + "/api/cart/get", {}, { headers: { token } })
    setCartItems(response.data.cartData);
  }

//to make sure user is login when they reload the page
  useEffect(() => {
   
    async function loadData() {
      await fetchFoodList()
      if (localStorage.getItem("token")) {
        setToken(localStorage.getItem("token"));
        loadCartData(localStorage.getItem("token"));
      }
    }
    loadData();
},[])

  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,token,setToken,navigate
  };
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};
export default StoreContextProvider;
