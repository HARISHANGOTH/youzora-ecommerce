import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// HOME
import HomePage from "./Components/HomePage";

// ADMIN
import AdminRegister from "./Components/Admin/AdminRegister";
import AdminLogin from "./Components/Admin/AdminLogin";
import AdminHome from "./Components/Admin/AdminHome";
import AdminLogout from "./Components/Admin/AdminLogout";
import AdminProfile from "./Components/Admin/AdminProfile";

// MERCHANT
import MerchantLogin from "./Components/Merchant/MerchantLogin";
import MerchantHome from "./Components/Merchant/MerchantHome";
import MerchantProfile from "./Components/Merchant/MerchantProfile";
import MerchantOnboarding from "./Components/Merchant/MerchantOnboarding";

// USER
import UserRegister from "./Components/User/UserRegister";
import UserLogin from "./Components/User/UserLogin";
import UserHome from "./Components/User/UserHome";
import UserProfile from "./Components/User/UserProfile";

// PRODUCT / STORE
import ProductDetails from "./Components/Products/ProductDetails";
import ProductSection from "./Components/Products/ProductSection";
import StoreHome from "./Components/Store/StoreHome";

// CATEGORY
import CategoryRegister from "./Components/Category/CategoryRegister";
import CategoryProducts from "./Components/Category/CategoryProducts";

// SEARCH
import SearchBarProducts from "./Components/Products/SearchBarProducts";

// CART
import Cart from "./Components/Cart/Cart";

// PAYMENT
import OrderPayment from "./Components/Payment/OrderPayment";
import DebitCard from "./Components/Payment/DebitCard";

// ADMIN PRODUCT UPLOAD
import UploadProductAdmin from "./Components/Products/UploadProductAdmin";

// PREMIUM LOGIN
import PremiumLogin from "./Components/Login/PremiumLogin";

import OtpRequest from "./Components/Auth/OtpRequest";
import VerifyOtp from "./Components/Auth/VerifyOtp";
import CompleteProfile from "./Components/Auth/CompleteProfile";
import AccountLayout from "./Components/Account/AccountLayout";
import { PersonalInfo, Orders, Addresses, Wishlist } from "./Components/Account/AccountDashboard";


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>

          {/* DEFAULT LANDING PAGE */}
          <Route path="/" element={<HomePage />} />

          {/* MULTI STORE ROUTES */}
          <Route path="/:store" element={<StoreHome />} />
          <Route path="/:store/product/:productId" element={<ProductDetails />} />
          <Route path="/:store/cart" element={<Cart />} />
          <Route path="/:store/categories/:categoryId/products" element={<CategoryProducts />} />
          <Route path="/:store/search/:keyword" element={<SearchBarProducts />} />

          {/* USER ROUTES */}
          <Route path="/userregister" element={<UserRegister />} />
          <Route path="/userlogin" element={<UserLogin />} />
          <Route path="/userhome" element={<UserHome />} />
          <Route path="/userprofile" element={<UserProfile />} />

          {/* ADMIN ROUTES */}
          <Route path="/adminregister" element={<AdminRegister />} />
          <Route path="/adminlogin" element={<AdminLogin />} />
          <Route path="/adminhome" element={<AdminHome />} />
          <Route path="/adminlogout" element={<AdminLogout />} />
          <Route path="/adminprofile" element={<AdminProfile />} />

          {/* MERCHANT ROUTES */}
          <Route path="/merchantlogin" element={<MerchantLogin />} />
          <Route path="/merchanthome" element={<MerchantHome />} />
          <Route path="/merchantprofile" element={<MerchantProfile />} />
          <Route path="/merchant/onboarding" element={<MerchantOnboarding />} />

          {/* OTHER ROUTES */}
          <Route path="/categoryregister" element={<CategoryRegister />} />
          <Route path="/orderpayment" element={<OrderPayment />} />
          <Route path="/debitCard" element={<DebitCard />} />
          <Route path="/uploadproductadmin" element={<UploadProductAdmin />} />

           {/* PREMIUM LOGIN */}
          <Route path="/premiumlogin" element={<PremiumLogin />} />

          {/* OTP FLOW UNDER STORE */}
          <Route path="/:store/auth/request" element={<OtpRequest />} />
          <Route path="/:store/auth/verify" element={<VerifyOtp />} />
          <Route path="/:store/auth/complete-profile" element={<CompleteProfile />} />

          {/* ACCOUNT LAYOUT + SUBROUTES */}
          <Route path="/:store/account" element={<AccountLayout />}>
            <Route index element={<PersonalInfo />} />   {/* default */}
            <Route path="personal" element={<PersonalInfo />} />
            <Route path="orders" element={<Orders />} />
            <Route path="addresses" element={<Addresses />} />
            <Route path="wishlist" element={<Wishlist />} />
          </Route>   {/* YOU FORGOT THIS CLOSING TAG */}

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
