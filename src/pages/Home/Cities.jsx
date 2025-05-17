import React from 'react';
import city_data from './city-data';

const Cities = () => {
  return (
    <div className="section flex h-fit w-full   flex-col pl-50">
      <h1 className="pt-30 pb-2 text-2xl font-bold ">
        Cities with food delivery
      </h1>
      <div className="box-container flex-wrap h-fit  gap-5  w-[70vw] flex ">
        {city_data.map(({ order, city }) => (
          <div className=" border text-center text-sm font-semibold  px-8 py-5 border-gray-400 rounded-md cursor-pointer ">
            {order}

            <span className="block">{city}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cities;
