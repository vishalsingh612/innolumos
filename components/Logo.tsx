import React from 'react';
import logo from './image/logo.jpeg';

interface LogoProps {
  showText?: boolean;
  tagline?: boolean;
  textColor?: string;
  taglineColor?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: 'w-12 sm:w-14',
  md: 'w-16 sm:w-20',
  lg: 'w-20 sm:w-24 md:w-28'
};

const Logo: React.FC<LogoProps> = ({
  showText = true,
  tagline = false,
  textColor = 'text-[#8b2b8d]',
  taglineColor = 'text-black',
  size = 'lg'
}) => {
  return (
    <div className="flex flex-col items-center justify-center">
      
      {/* Logo Image */}
      <img
        src={logo}
        alt="Innolumos Logo"
        className={`${sizeMap[size]} h-auto object-contain`}
        loading="eager"
      />
    </div>
  );
};

export default Logo;
