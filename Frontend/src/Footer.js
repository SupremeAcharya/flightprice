import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white py-4 text-center">
      <div className="container mx-auto">
        <p>&copy; {new Date().getFullYear()} Flight Predicting App. All rights reserved.</p>
      </div>
    </footer>
  );
};
