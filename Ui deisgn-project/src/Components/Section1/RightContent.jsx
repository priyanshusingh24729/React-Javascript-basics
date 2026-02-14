import React from 'react'
import Rightcard from './Rightcard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full p-6 overflow-x-auto flex flex-nowrap gap-10 w-2/1'>
        
      {props.user.map(function(elem){
        return < Rightcard img={elem.img} number={elem.number}/>

      })}
    </div>
  )
}

export default RightContent
