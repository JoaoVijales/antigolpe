
import React from 'react';


interface IconProps {
    width: number;
    height: number;
    strokeWidth: number;
}

export default function IconHelp({ width, height, strokeWidth }: IconProps) {


    return (
        <svg width={width} height={height} viewBox="0 0 85 85" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path 
                d="M42.4999 81.9643C64.2958 81.9643 81.9642 64.2959 81.9642 42.5001C81.9642 20.7045 64.2958 3.03577 42.4999 3.03577C20.7044 3.03577 3.03564 20.7045 3.03564 42.5001C3.03564 64.2959 20.7044 81.9643 42.4999 81.9643Z" 
                stroke="currentColor" 
                strokeWidth={strokeWidth} 
                strokeLinecap="round" 
                strokeLinejoin="round"
            />
            <path 
                d="M31.875 31.8728C31.875 29.7713 32.4987 27.7171 33.6673 25.9698C34.8358 24.2226 36.4968 22.8608 38.44 22.0565C40.3832 21.2524 42.5215 21.042 44.5844 21.452C46.6473 21.8619 48.5422 22.8738 50.0295 24.3598C51.5168 25.8457 52.5296 27.7389 52.94 29.7999C53.3503 31.861 53.1398 33.9973 52.3348 35.9388C51.5299 37.8802 50.1668 39.5396 48.4179 40.7071C46.6691 41.8745 44.613 42.4977 42.5097 42.4977V49.581" 
                stroke="currentColor" 
                strokeWidth={strokeWidth} 
                strokeLinecap="round" 
                strokeLinejoin="round"
            />
            <path 
                d="M42.5 63.4981C41.6618 63.4981 40.9822 62.8187 40.9822 61.9803C40.9822 61.1418 41.6618 60.4624 42.5 60.4624" 
                stroke="currentColor" 
                strokeWidth={strokeWidth} 
                strokeLinecap="round" 
                strokeLinejoin="round"
            />
            <path 
                d="M42.5 63.4981C43.3383 63.4981 44.0179 62.8187 44.0179 61.9803C44.0179 61.1418 43.3383 60.4624 42.5 60.4624" 
                stroke="currentColor" 
                strokeWidth={strokeWidth} 
                strokeLinecap="round" 
                strokeLinejoin="round"
            />
        </svg>
    )
}