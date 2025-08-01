import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import Spinner from "./Spinner";
import useGif from '../hooks/useGif'; 
import './Tag.css'// ✅ Correct


const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;

const Tag = () => {

  const [tag,settag]=useState('car');
//   const [gif, setgif] = useState("");
//   const [loading, setloading] = useState(false);

//   async function fetchdata() {
//     setloading(true);
//     const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
//     const { data } = await axios.get(url);
//     const imageSource = data.data.images.downsized_large.url;
//     setgif(imageSource);
//     setloading(false);
//   }


//   useEffect(() => {
//     fetchdata();
//   }, []);

  const {gif,fetchdata,loading}=useGif(tag);

  function clickHandler() {
    fetchdata(tag);
  }

  
  return (
    <div className="tag-container">
     
        <h2 className="tag-title">Random {tag} Gif</h2>
    
      <div>{loading ? <Spinner /> : <img src={gif} className="tag-img"></img>}</div>

      <div>
        <input type="text" value={tag}  className="tag-input" onChange={(e) => settag(e.target.value) } />
      </div>
      
        <button onClick={clickHandler} className="tag-button">Generate Image</button>
      
    </div>
  );
};

export default Tag;
