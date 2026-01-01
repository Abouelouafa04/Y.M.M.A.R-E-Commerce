import React from 'react';

/**
 * Logo Component
 * @param {Object} props
 * @param {string} [props.className] - Additional CSS classes
 * @param {boolean} [props.showText=true] - Show text label
 * @param {('sm'|'md'|'lg')} [props.size='md'] - Logo size
 */
const Logo = ({ className = "", showText = true, size = 'md' }) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-16 h-16"
  };

  const textClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl"
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div className={`${sizeClasses[size]} relative flex items-center justify-center flex-shrink-0`}>
         <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
            {/* Handle - Yellow/Orange Arc */}
            <path 
                d="M33 28 C33 14 67 14 67 28" 
                stroke="#FBBF24" 
                strokeWidth="6" 
                strokeLinecap="round" 
            />
            
            {/* Top Shape - Orange */}
            <path 
                d="M20 32 H80 L80 52 L20 72 Z" 
                fill="#F59E0B" 
            />
            
            {/* Middle Shape - Cyan */}
            <path 
                d="M20 78 L80 58 L80 72 L20 92 Z" 
                fill="#06B6D4" 
            />
            
            {/* Bottom Shape - Dark Blue */}
            <path 
                d="M50 92 L80 82 V92 Z" 
                fill="#1E3A8A" 
            />
         </svg>
      </div>
      {showText && (
        <div className="flex flex-col justify-center">
            <span className={`font-black tracking-tight text-gray-800 leading-none ${textClasses[size]}`}>
            M.M.Y.A.R
            </span>
            {size !== 'sm' && (
                <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase ml-0.5 mt-0.5">
                    Online Store
                </span>
            )}
        </div>
      )}
    </div>
  );
};

export default Logo;
