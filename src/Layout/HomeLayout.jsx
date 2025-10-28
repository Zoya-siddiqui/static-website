import React from 'react';
import Navbar from '../component/Navbar';
import MinimalFooter from '../component/Footer';

const HomeLayout = ({ children }) => {
  return (
    <div className="flex flex-col ">
    <Navbar/>

      <main className="flex-1">
        {children}
      </main>

  <MinimalFooter/>
    </div>
  );
};

export default HomeLayout;
