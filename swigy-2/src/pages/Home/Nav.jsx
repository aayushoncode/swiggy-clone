import React from 'react'
import ing from '/logo/u.png'
 const Nav = () => {
  return (
    <div class="h-30 min-w-[26vw]  lg:w-full absolute z-9 flex justify-between pr-30 pl-30">
      <div class="flex items-center">
        <img src={ing} alt="" class="h-10" />
      </div>
      <div class="text-xl font-semibold text-white flex gap-8 items-center">
        <p>Swiggy Corporate</p>
        <p>Partner with us</p>
        <button class="flex border rounded-xl p-3 ">Get the App</button>
        <button class="flex bg-black rounded-xl py-3 px-9 ">Sign in</button>
      </div>
    </div>
  );
}
export default Nav
