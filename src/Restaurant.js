import { useEffect, useState } from "react";
import HeaderRestaurant from "./HeaderRestaurant";
import Shimmer from "./Shimmer";
import axios from "axios";
import FoodCardRestaurant from "./FoodCardRestaurant";
import FoodCartRestaurant from "./FoodCartRestaurant";
import RestaurantSection from "./RestaurantSection";
import DeliverableRestaurant from "./DeliverableRestaurant";

function Restaurant(){

    const [RestaurantData,setRestaurantData]=useState(null);

    async function FetchData(){
      try {
    const swiggyURL =
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";

    const proxyServer = "https://cors-anywhere.herokuapp.com/";

    const response = await axios.get(proxyServer + swiggyURL);
    setRestaurantData(response.data);
  } catch (err) {
    console.log(err);
  }
}

    useEffect(()=>{
      
      FetchData();
    
    },[])

    if(!RestaurantData){
        return <Shimmer></Shimmer> ;
    }
    return (
        <>
       <HeaderRestaurant></HeaderRestaurant>
       <FoodCartRestaurant RestData={RestaurantData} ></FoodCartRestaurant>
       <RestaurantSection RestaurantData={RestaurantData}></RestaurantSection>
       <DeliverableRestaurant RData={RestaurantData}></DeliverableRestaurant>
        </>
    )
}

export default Restaurant;