import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";
import Spinner from "../Components/Spinner";

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;

const useGif = (tag) => {
    console.log(tag);
  
  const [gif, setGif] = useState('');
  const [loadingState, setLoadingState] = useState(false);
  async function fetchData() {
    setLoadingState(true);
    const { data } = await axios.get(
        tag ? `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}` :
      `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
    );
    const imageSource = data.data?.images?.downsized_large?.url;
    setGif(imageSource);
    setLoadingState(false);
  }
  useEffect(() => {
    fetchData();
  }, []);
  return{gif, loadingState, fetchData}
};

export default useGif;
