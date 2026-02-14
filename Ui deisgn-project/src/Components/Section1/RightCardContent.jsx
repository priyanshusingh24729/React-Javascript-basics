import React from 'react'

const RightCardContent = (props) => {
  return (
    <div>
      <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between'>
        <h2 className='bg-white rounded-full h-10 w-10 flex justify-center items-center font-bold'>{props.number}</h2>
        <div>
            <p className='text-md leading-normal mb-8 text-white '>Lorem ipsum dolor sit amet consectetur adipisicing elit. A, doloribus,guiioihhog,jjjo?</p>
            <div className='flex justify-between'>
                <button className='bg-blue-600 text-white px-7 py-3 rounded-full text-md'>Satisfied</button>
                <button className='bg-blue-600 text-white px-4 py-3 rounded-full text-md'><i className="ri-arrow-right-line"></i></button>
            </div>
        </div>
        </div>
    </div>
  )
}

export default RightCardContent
