import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-4">
      <p className="mb-0">
        &copy; {new Date().getFullYear()} Library Management System | All Rights Reserved
      </p>
      <small>Designed with ❤️ using React & Bootstrap</small>
    </footer>
  );
}
