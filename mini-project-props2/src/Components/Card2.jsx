import React from 'react'

const Card2 = (props) => {
  return (
    <div>
       <div className="card">
          <div className="top">
            <button>available</button>
            <h3>{props.pay}</h3>
          </div>
          <div className="center1">
            <img src={props.img}alt="" />
            <h3>{props.name}</h3>
            <h5>{props.post}</h5>
            <h6>Epic Coder</h6>
          </div>
          <div className="center2">
            <button className='btn1'>UI</button>
            <button className='btn1'>UX</button>
            <button className='btn2'>photoshop</button>
            <button className='btn3'>+4</button>            
          </div>

          <div className="bottom">
            <p>{props.description}</p>
            <h3>View profile</h3>

          </div>
        </div>
    </div>
  )
}

export default Card2
