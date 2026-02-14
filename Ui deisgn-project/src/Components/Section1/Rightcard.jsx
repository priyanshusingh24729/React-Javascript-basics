import React from 'react'
import RightCardContent from './RightCardContent'

const Rightcard = (props) => {
  return (
    <div className='h-full w-1/3 shrink-0 bg-blue-400 overflow-hidden relative rounded-4xl'>
        <img className='h-full w-full object-cover-' src={props.img} alt="" />
        <RightCardContent number={props.number}/>
    </div>

  )
}

export default Rightcard
