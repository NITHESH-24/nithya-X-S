import React from 'react';

const Footer = () => {
  return (
    <footer className="glass-card rounded-none border-b-0 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Nithya X&amp;S. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-all">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-all">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-all">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
