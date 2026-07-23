import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Shimmer from "../Shimmer";
import axios from "axios";
function MenuCard(){
  
  const [MenuData,setmenuData]=useState(null);
  const {id}=useParams();
    

  async function fetchMenuData(){
       try {
        console.log(id);
    const swiggyURL=`https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`

    const proxyServer = "https://cors-anywhere.herokuapp.com/";

    const response = await axios.get(proxyServer+swiggyURL);
    setmenuData(response.data);
  } catch (err) {
    console.log(err);
  }

  }
  useEffect(()=>{
    fetchMenuData();
  },[id]) 
   console.log(MenuData);


      if(!MenuData){
          return <Shimmer></Shimmer> ;
      }

    return (
        <>
        <h1>id:{id}</h1>
        
        </>
    )
}
export default MenuCard;