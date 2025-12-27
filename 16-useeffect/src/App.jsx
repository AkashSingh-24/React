import React, { useEffect, useState } from 'react'

const App = () => {
 const [num, setNum] = useState(0)

 useEffect(function(){
  console.log("use effect...");
 })
  

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={()=>{
        setNum(n+1)
      }}>click</button>
    </div>
  )
}

export default App