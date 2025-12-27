import React from 'react'

const App = () => {

  // function btnClicked(){
  //   console.log("button is clicked"); 
  // }

  // function Enter() {
  //   console.log('Mouse Enetr'); 
  // }

  // function inutChanging(val){
  //   console.log(val);
  // }
  
  const pageScrolling = (elem)=>{
    if(elem>0){
      console.log('seedha scrolling..');
    }else{
      console.log('ulta scrolling');
    }
  }
  return (
    // <div>
    //   <h1>hello, Akash</h1>

    //   <button onMouseEnter={Enter} onClick={btnClicked}>change user</button>
    //   <button onClick={() => {
    //     console.log("clicked");
    //   }}>clicl</button>
    //   <input onChange={function(elem){
    //     inutChanging(elem.target.value)
    //   }}
    //   type='text' placeholder='Enter Name'></input>

    // </div>
    <div onWheel={(elem)=>{
      pageScrolling(elem.deltaY)
    }}>
      <div className="page1"></div>
      <div className="page2"></div>
      <div className="page3"></div>
    </div>
  )
}

export default App

