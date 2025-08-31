
import React from 'react';

const RulerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        {...props}
    >
        <path d="M21,6H3V4H21V6M21,10H3V8H21V10M11,14H3V12H11V14M21,18H3V16H21V18Z" />
    </svg>
);

export default RulerIcon;
