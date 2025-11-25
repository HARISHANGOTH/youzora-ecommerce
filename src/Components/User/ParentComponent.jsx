import React from 'react';
import GetUser from './GetUser'; 

const ParentComponent = () => {
  return (
    <div>
      <h1>Fetch User Details</h1>
      <GetUser />
    </div>
  );
};

export default ParentComponent;
