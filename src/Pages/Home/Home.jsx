// import React from 'react'
// import "./Home.css"
// import { Player } from "@lottiefiles/react-lottie-player";
// import Titlecards from '../../Components/Titlecards/Titlecards';
// import Galary from '../../Components/Galary/Galary';
// import { useNavigate } from 'react-router-dom';

// export const Home = () => {
//   const navigate = useNavigate();
//   const galary = ()=>{
//     navigate("/Gallery")
//   }
//   return (
//     <>
//       <div>
//         <div className="navbar">
//           <div id="nav1"> 
//           <div className="logo"><img src="logo5.png" alt="" /></div>
//           </div>
//           <div id="nav2">
//             <span>Galary</span>
//             <span>Let's Connect</span>
//           </div>
//         </div>
//       </div>
//       <div className="text">
//         <p><img src="h3.png" alt="" /></p>
//         <p id='explore'>Welcome to my Art Collection, Explore & Share</p>
//       </div>

// <Player className='hero'
//   autoplay
//   loop
//   src="/hero1.json"
// />
//         <div className="bodyy">
//         <p><img src="h1.png" alt="" /></p>
//         <Titlecards/>
//         <p><img src="h2.png" alt="" /></p>
//       </div>
//       <Galary/>
//       <button className='buts' onClick={galary}>More </button>
//       <div className="end">
//       <h1>Thanks For Visiting !!!!</h1>
//     <Player className='thank'
//       src="thanks.json"
//       loop
//       autoplay
//     />
//     </div>
//     </>
//   )
// }

// export default Home;

// {/* <div className="bg">
//   <img src="/bgg.jpg" alt="background" />
// </div> */}

import React from 'react'
import "./Home.css"
import Titlecards from '../../Components/Titlecards/Titlecards'
import { Player } from "@lottiefiles/react-lottie-player";
import Galary from '../../Components/Galary/Galary';
import { useNavigate } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
export const Home = () => {
    const navigate = useNavigate();
  const galary = ()=>{
    navigate("/Gallery")
  }
  const goToInsta = () => {
    window.open("https://www.instagram.com/artdiction07?igsh=YWw5dXc2ZTRwNTk1", "_blank");
  };
  return (
    <>
    <div>
      <div className="navbar">
        <div className="nav1">
          <img src="logo5.png" alt="" />
        </div>
        <div className="nav2">
          <HashLink className='gall' smooth to="/gallery#galleryyy">𝙶𝚊𝚕𝚕𝚎𝚛𝚢</HashLink>

          <span onClick={goToInsta}><img src="insta.png" alt="" /></span>
        </div>
      </div>
    </div>
    <div className="hii">
      <p>Ｈｉｅｅｅｅｅｅｅｅｅｅｅｅｅｅｅｅｅｅｅ</p>
      <p>Ｗｅｌｃｏｍｅ Ｔｏ Ｍｙ Ｈｏｍｅ</p>
    </div>

    {/* BACKGROUND IMAGEEE */}
   <div className="bg"></div>
     <Player className='hero'
        autoplay
        loop
        speed={1}
        src="/hero1.json"
      />
  <div className="creater-text"><p>Ｍｅｅｔ  Ｔｈｅ  Ａｒｔｉｓｔ</p></div>
<div className="creater">
  <div className="catt">
      <Player
      src="cat.json" className='cat'
      loop
      autoplay/>
      </div> 
      <div className="info">
        <p>𝓢𝓲𝓷𝓾</p>
        <p className='idd'>@𝚊𝚛𝚝𝚍𝚒𝚌𝚝𝚒𝚘𝚗07</p>
      </div>
</div>
      <div className="artt">
        <div className="g-text">
          <p>Ａｒｔ Ｇａｌｌｅｒｙ</p>
        </div>

        <div className="g">
          <Galary/>
        </div>
      </div>
      <div className="btns">
      <button className='buts' onClick={galary}>More </button>
      </div>
      <div className="end">
      <p>Ｔｈａｎｋ Ｙｏｕ </p> 
       <p>Ｆｏｒ</p>
      <p>Ｖｉｓｉｔｉｎｇ</p>
      <Player className='thank'
      src="thanks.json"
      loop
      autoplay
    />
    </div>
</>  )
}

export default Home;
