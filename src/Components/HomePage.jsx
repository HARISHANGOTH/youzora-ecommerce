import React from 'react';
import Header from './User/Header';
import ProductSection from './Products/ProductSection';
import SpecialOffer from './Offers/SpecialOffer';   // ⭐ Add this import

const HomePage = () => {
  return (
    <div className='flipcart'>
      <Header />

      {/* ⭐ SPECIAL OFFER SECTION */}
      <SpecialOffer />

      {/* ⭐ PRODUCT SECTION */}
      <ProductSection />
    </div>
  );
};

export default HomePage;
