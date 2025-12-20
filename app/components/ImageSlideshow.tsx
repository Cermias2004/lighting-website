'use client';
import { useState, useEffect } from 'react';

const ImageSlideshow = () =>{
    
    const images = [
        '/images/slide1.jpg',
        '/images/slide2.jpg',
        '/images/slide3.jpg',
        '/images/slide4.jpg',
    ];

    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 1000);

        return () => clearInterval(interval);
    });

    return (
        <div className="absolute inset-0 ">
            <img
                key={currentImageIndex}
                src={images[currentImageIndex]}
                alt="slideshow"
                className="object-cover w-full h-full"
            />
        </div>
    )
};

export default ImageSlideshow;
