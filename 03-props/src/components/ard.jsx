import React from 'react'


const ard = (props) => {
  
  
  return (
     <div className="Card">
        <img src = {props.img}></img>
        <h1>{props.user        },{props.age}</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iure quo praesentium voluptatum nostrum amet? Pariatur facilis suscipit sint quis. Inventore aliquam quisquam nobis tenetur voluptatibus sequi nihil veniam impedit. Tempora!</p>
        <button>View Profile</button>
      </div>
  )
}

export default ard