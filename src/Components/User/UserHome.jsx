import React from "react";
import UserHeader from './UserHeader';
import ProductSection from '../Products/ProductSection';
import SpecialOffer from "../Offers/SpecialOffer";

const UserHome = () => {
  return (
    <div className="flipcart">
      <UserHeader />
      <SpecialOffer />
      <ProductSection />
    </div>
  );
};

export default UserHome;
