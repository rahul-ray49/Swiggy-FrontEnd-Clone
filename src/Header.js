import { Link } from "react-router-dom";

function Header(){

 return <>
  

  <header className="bg-[#ff5200] font-serif">



    <div className="py-8 flex justify-between container mx-auto font-extrabold">
        <img className="h-12 w-40" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png" ></img>
        <div className="flex text-white text-base gap-8 items-center">
           <a href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
           <a href="https://partner.swiggy.com/food/login">Partner With us</a>
           <a className="border border-white py-3 px-4 rounded-md" href="https://www.swiggy.com/corporate/">Get the app</a>
           <a className="py-3 px-4 bg-black rounded-md" href="https://www.swiggy.com/corporate/">Sign in</a>
        </div>
    </div>



    <div className="pt-16 pb-8 relative">
     <img className="w-62 h-110 absolute left-0 top-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
     <div className="max-w-[60%] text-5xl text-white mx-auto text-center font-extrabold">Order food & groceries. Discover best restaurants. Swiggy it!</div>
     <div className="max-w-[60%] container mx-auto flex gap-6 mt-6 px-9">
        <input placeholder="Delhi,India" className="w-[30%] px-6 py-3 bg-white text-xl rounded-xl"></input>
        <input placeholder="search for item,restaurant and more" className="w-[55%] px-6 py-3 bg-white text-xl rounded-xl"></input>
     </div>
     <img className="w-62 h-110 absolute right-0 top-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
    </div>





    <div className="max-w-[80%] flex  mx-auto">
        <Link to="/restaurant">
      
             <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"></img>
  
        </Link>
        <Link to="https://www.swiggy.com/dineout">
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"></img>

        </Link>
  
         <a href="https://www.swiggy.com/dineout">
             <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"></img>
  
        </a>
             
       
  </div>


  </header>
 
 
 
 
 
 </>

}

export default Header;