import { useState } from "react";
import { descriptions, images } from "../data";
import { ArrowLeft, ArrowRight } from "lucide-react";

const getRandomNumber = () => Math.floor(Math.random() * 41) - 20

const Slider = () => {
  const [index, setIndex] = useState(1);
  return (
    <div className="relative">
      <div className="flex gap-x-20 flex-col items-center lg:flex-row lg:items-start">
        <div className="relative sm:w-[400px] sm:h-[400px] w-[300px] h-[300px] isolate">
          {images.map((img, i) => (
            <img
              src={img}
              key={i}
              style={{transform: `rotate(${index === i ? 0 : getRandomNumber()}deg)`}}
              className={`w-full h-full object-cover absolute rounded-3xl transition-all duration-300 ${
                i === index ? "opacity-100 z-1" : "opacity-40 -z-1"
              }`}
            />
          ))}
        </div>
        <div className="relative sm:w-[400px] w-[320px] mt-22 lg:mt-5 ">
          {descriptions.map((desc, i) => (
            <p
              key={i}
              className={`absolute text-center lg:text-start text-gray-200 text-xl transition-all duration-300 ${
                i === index ? "opacity-100 visible delay-200" : "opacity-0 invisible"
              }`}
            >
              {desc}
            </p>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 lg:-bottom-20 left-1/2 -translate-x-1/2 flex gap-x-5">
        <button onClick={() => setIndex(prev => prev === 0 ? images.length - 1 : prev - 1)} className="bg-gray-100 p-1.5 cursor-pointer rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
          <ArrowLeft size={18} />
        </button>
        <button onClick={() => setIndex(prev => prev === images.length - 1 ? 0 : prev + 1)} className="bg-gray-100 p-1.5 cursor-pointer rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default Slider;
