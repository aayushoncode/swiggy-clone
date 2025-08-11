import React from 'react';
import data from './data';

const Card = () => {
  return (
    <div className=" flex flex-col items-center w-full">
      <h1 className="pt-30 pr-120 pb-5 font-bold text-2xl">
        Discover best restaurants on Dineout6
      </h1>
      <div
        className="card-parent  flex h-fit w-[70vw]  pb-4 gap-x-4 overflow-auto no-scrollbar
          "
      >
        {data.map(
          ({
            Image,
            restaurant_name,
            rating,
            food_type,
            price,
            address,
            distance,
            booking,
            offer_img,
            discount,
          }) => (
            <div>
              <div className="card  w-[23vw] cursor-pointer  pb-3 border  border-gray-200 relative rounded-2xl ">
                <img
                  src={Image}
                  alt="Your image"
                  class="w-full rounded-t-2xl h-48 object-cover"
                />

                <div class="w-64">
                  <div class="absolute top-33 inset-x-0  h-1/6 bg-gradient-to-t from-black to-transparent opacity-100"></div>
                </div>

                <p className="absolute text-md top-40 z-2 pl-4 font-bold text-white ">
                  {restaurant_name}
                </p>
                <p className="absolute text-md top-40  pl-65 font-semibold text-white ">
                  {rating}
                </p>
                <div className=" bg-white text-xs h-fit">
                  <ul className="w-[100%] flex flex-wrap gap-y-1   gap-x-32 pt-5 text-gray-500 ">
                    <li className="pl-4">{food_type}</li>
                    <li>{price}</li>
                    <li className="pl-4">{address}</li>
                    <li className="pl-3">{distance}</li>
                  </ul>

                  <div className="pl-4 pt-3 pr-3 flex flex-col gap-2">
                    <button className="text-gray-500 w-28 text-xs rounded-2xl bg-gray-200 px-2 py-[1px]">
                      {booking}
                    </button>

                    <button className="flex  bg-green-600 rounded-md font-semibold py-1.5 text-white text-xs pl-2">
                      <img src={offer_img} alt="" className="h-[20px] pr-1" />
                      <ul className="flex gap-5 items-center">
                        <li>Flat 20% off on pre-booking</li>
                        <li>+ 2 more</li>
                      </ul>
                    </button>
                    <button className="flex bg-green-200 rounded-md  py-1.5 text-green-700 text-xs pl-3">
                      Up to 10% off with bank offers
                    </button>

                    <a href="/" className="text-blue-800 pl-1">
                      {discount}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Card;
