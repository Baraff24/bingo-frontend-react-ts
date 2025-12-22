import React from 'react';
import {SocialLinks} from "../index.ts";

const Header: React.FC = () => {
  return (
    <header className="py-3 border-b bg-white">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        {/* Logo and Name */}
        <a
          href="https://gdglecce.it/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center mb-4 md:mb-0"
        >
          <img
            src="https://media.licdn.com/dms/image/v2/D4D0BAQHaEngJTUkAkA/company-logo_200_200/company-logo_200_200/0/1715794512434?e=2147483647&v=beta&t=tqVty4j0O4CTt5j5Yh4NJpkDZg86QFqHDczf1x1gqWA"
            width={50}
            height={50}
            alt="Logo AUP"
            className="h-12 w-12 mr-3"
          />
          <span className="text-xl font-semibold text-gray-800">GDG LECCE</span>
        </a>

        {/* Social Links */}
        <SocialLinks />

      </div>
    </header>
  );
};

export default Header;
