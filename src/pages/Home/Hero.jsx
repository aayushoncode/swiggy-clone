import React from 'react';
import img from '/images/Sushi_replace.avif';
import icg from '/images/Veggies_new.avif';
import { FaMapMarkerAlt } from 'react-icons/fa'; // Font Awesome location icon
import { FaSearch } from 'react-icons/fa'; // Font Awesome search icon
import data from './Img';

const Hero = () => {
  return (
    <div class="h-[135vh] bg-orange-600 min-w-[26vw] lg:w-full relative">
      <div class="flex justify-between relative pt-30">
        <img src={icg} alt="" class="h-[80vh] " />
        <img src={img} alt="" class="h-[80vh] " />
        <div class="text-4xl font-bold absolute text-white h-[30vh] w-full text-center top-50 ">
          <h1>
            Order food. Discover best
            <span className="block pt-3">restaurants. Swiggy it!!</span>
          </h1>

          <div className="flex pl-30 gap-5">
            <div className="relative w-full  md:w-73 pt-8">
              <input
                type="text"
                placeholder="Enter your delivery  location"
                className="w-full font-semibold pl-10 pr-5 py-4 bg-white absolute left-55 outline-none text-gray-600 text-xl rounded-xl caret-orange-700"
              />
              <FaMapMarkerAlt className="absolute left-57 top-13  text-2xl text-orange-500 cursor-pointer" />
            </div>

            <div className=" relative w-full flex md:w-130 pt-8">
              <input
                type="text"
                placeholder="Search for restaurant, item or more"
                className="w-full font-semibold pl-10 pr-5 py-4 bg-white absolute left-55 outline-none text-gray-600 text-xl rounded-xl caret-orange-700"
              />
              <FaSearch className="absolute left-175 top-13 font-extralight  text-2xl text-gray-500 cursor-pointer" />
            </div>
          </div>
        </div>
        <div className="flex absolute top-105 left-60">
          {data.map(({ image }) => (
            <div>
              <div className="transform transition-transform duration-200 hover:scale-110">
                <img
                  src={image}
                  alt="Your image"
                  class="w-full rounded-t-2xl h-48 object-cover"
                  className="cursor-pointer h-75"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
