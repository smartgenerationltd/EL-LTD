
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-6">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {new Date().getFullYear()} EL LTD. All Rights Reserved.</p>
        <p className="text-sm mt-1">Your Partner in Digital Transformation.</p>
      </div>
    </footer>
  );
};

export default Footer;
