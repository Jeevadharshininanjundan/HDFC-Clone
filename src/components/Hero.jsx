import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
    {
        id: 1,
        title: "Festive Treats 5.0",
        description: "Get up to 10% CashBack on Credit Cards & EasyEMI.",
        bgColor: "bg-gradient-to-r from-blue-900 to-blue-700",
        image: "https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Home Loans @ 8.35%*",
        description: "Fulfill your dream of owning a home with our low interest rates.",
        bgColor: "bg-gradient-to-r from-red-800 to-red-600",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Xpress Personal Loan",
        description: "Get money in your account in 10 seconds. 24x7.",
        bgColor: "bg-gradient-to-r from-green-800 to-green-600",
        image: "https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?q=80&w=2070&auto=format&fit=crop"
    }
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                    <div className={`w-full h-full flex items-center justify-center ${slide.bgColor} text-white`}>
                        <div className="container mx-auto px-4 flex flex-col-reverse md:flex-row items-center justify-between">
                            <div className="md:w-1/2 text-center md:text-left p-6">
                                <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-md">{slide.title}</h1>
                                <p className="text-lg md:text-xl mb-8 drop-shadow">{slide.description}</p>
                                <button className="bg-white text-primary font-bold py-3 px-8 rounded shadow hover:bg-gray-100 transition transform hover:-translate-y-1">
                                    Know More
                                </button>
                            </div>
                            {/* Image Section */}
                            <div className="md:w-1/2 p-6 hidden md:block">
                                <div className="w-full h-64 rounded-lg overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition duration-500 border-4 border-white/20">
                                    <img
                                        src={slide.image}
                                        alt={slide.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            <button
                onClick={prevSlide}
                className="absolute top-1/2 left-4 z-20 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition"
            >
                <ChevronLeft size={24} />
            </button>
            <button
                onClick={nextSlide}
                className="absolute top-1/2 right-4 z-20 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition"
            >
                <ChevronRight size={24} />
            </button>

            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition ${index === currentSlide ? 'bg-white' : 'bg-white/50'}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Hero;
