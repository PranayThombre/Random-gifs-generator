import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import Spinner from "./Spinner";
import useGif from '../hooks/useGif'; 
import './Random.css' 


const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;

const Random = () => {

  
//   const [gif, setgif] = useState("");
//   const [loading, setloading] = useState(false);

//   async function fetchdata() {
//     setloading(true);
//     const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
//     const { data } = await axios.get(url);
//     const imageSource = data.data.images.downsized_large.url;
//     setgif(imageSource);
//     setloading(false);
//   }


//   useEffect(() => {
//     fetchdata();
//   }, []);

const {gif,fetchdata,loading}=useGif();


  function clickHandler() {
    fetchdata();
  }


  return (
    <div className="random-container">
      
        <h2 className="random-title"> A Random Gif</h2>
      
      <div>{loading ? <Spinner /> : <img src={gif} className="random-img"></img>}</div>
     
        <button onClick={clickHandler} className="random-button">Generate Image</button>
     
    </div>
  );
};

export default Random;
