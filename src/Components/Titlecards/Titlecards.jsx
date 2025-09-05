import React from 'react'
import "./Titlecards.css"
import { Player } from '@lottiefiles/react-lottie-player';
export const Titlecards = () => {
  return (
    <div className="title-1">

          <Player
      src="cat.json" className='cat'
      loop
      autoplay
    />
    {/* <div className="intro">
      <h1>Sinu</h1>
      <h4>@artaddiction</h4>
    </div> */}
    </div>
  )
}

export default Titlecards;

    //     <div className="menu">
          
    //       <div class="div1"> <img src="/o1.jpg"alt="jii" /></div>
    //       <div class="div2">2</div>
    //       <div class="div3">3</div>
    //       <div class="div4">4</div>
    //       <div class="div5">5</div>
    //       <div class="div6">6</div>
    //       <div class="div7">7</div>
          
    // </div>