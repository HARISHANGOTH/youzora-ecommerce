import React from "react";
import Header from "../User/Header";
import ProductSection from "../Products/ProductSection";
import SpecialOffer from "../Offers/SpecialOffer";

const StoreHome = () => {
  return (
    <>
      <Header />
      <SpecialOffer />
      <ProductSection />
    </>
  );
};

export default StoreHome;
