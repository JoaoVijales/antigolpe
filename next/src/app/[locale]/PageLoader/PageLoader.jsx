import React from 'react';

const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="page-loader"></div>
    </div>
  );
};

export default PageLoader;