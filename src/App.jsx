import { BrowserRouter, Routes, Route } from "react-router-dom"
import axios from "axios"
import MainLayout from "./layout/MainLayout"
import Dashboard from "./pages/ControlPanel/ControlPanel"
import Orders from "./pages/Orders/Orders"
import Inventory from "./pages/Inventory/Inventory"
import Delivery from "./pages/Delivery/Delivery"
import Chats from "./pages/Chats/Chats"
import './App.css'
import { useEffect } from "react"
import Login from "./pages/Auth/Login/Login"
import SignUp from "./pages/Auth/SignUp/SignUp"
import EnsureLogin from "./pages/Auth/EnsureLogin/EnsureLogin"
import DataPharmacy from "./pages/Auth/DataPharmacy/DataPharmacy"
import SuccessVerification from "./pages/Auth/SuccessVerification/SuccessVerification"
import { useGetPharmaciesDetailQuery } from "./redux/features/pharmacy/pharmacyApi"
import Products from "./pages/Products/Products"
import Cookies from "universal-cookie"
function App(){
    // const cookies = new Cookies();
    // const getInProgressOrders = async () => {
    //     try {
    //       const token = cookies.get("token");
      
    //       const response = await axios.get(
    //         `${import.meta.env.VITE_API}/orders/pharmacy`,
    //         {
    //           headers: {
    //             Authorization: `Bearer ${token}`,
    //           },
    //         }
    //       );
      
    //       console.log("Response:", response.data);
    //     } catch (error) {
    //       console.error("Error:", error.response?.data || error.message);
    //     }
    //   };
      
    //   getInProgressOrders();
  const { data: pharmacy, isLoading, error } =
  useGetPharmaciesDetailQuery();
   
      
useEffect(() => {
  console.log(pharmacy,'phar');
}, [pharmacy]);

    return(
        <BrowserRouter>
            <Routes>
                {/* Auth Pages without Sidebar */}
            

                {/* Dashboard Pages with Sidebar */}
                <Route path="/" element={<MainLayout/>}>
                    <Route index element={<Dashboard/>}/>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/signup" element={<SignUp/>}/>
                       
                    <Route path="data-pharmacy" element={<DataPharmacy/>}/>
                    <Route path="ensure-login" element={<EnsureLogin/>}/>
                    <Route path="success-verification" element={<SuccessVerification/>}/>
                    <Route path="orders" element={<Orders/>}/>
                    <Route path="inventory" element={<Inventory/>}/>
                    <Route path="products" element={<Products/>}/>
                    <Route path="delivery" element={<Delivery/>}/>
                    <Route path="chats" element={<Chats/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
