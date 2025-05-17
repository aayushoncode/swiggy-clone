import React from 'react'

import barCode from '/logo/barCode.avif'

const Barcode = () => {
  return (
    <div className='w-full pt-34 '>
      <img src={barCode} alt="" className='cursor-pointer'/>
    </div>
  )
}

export default Barcode
