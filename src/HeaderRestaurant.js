

function HeaderRestaurant(){



    return (
        <>
        
       <div className="bg-[#FF5200]">
          <div className="shadow-[0_8px_22px_-4px_rgba(0,0,0,0.15)] py-4 flex justify-between container w-screen font-extrabold mx-auto">
            <img className="h-12 w-40" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png" ></img>
           <div className=" flex text-white text-base gap-8 items-center">
           <a href="https://www.swiggy.com/corporate/" className=" hover:text-orange-300 transition duration-300">Swiggy Corporate</a>
           <a href="https://swiggy.com/search" className=" hover:text-orange-300 transition duration-300">Search</a>
           <a className="py-3 px-4 rounded-md  hover:text-orange-300 transition duration-300" href="https://www.swiggy.com/offers-near-me">Offers</a>
           <a href="https://swiggy.com/support" className="hover:text-orange-300 transition duration-300">Help</a>
           <a className="py-3 px-4 bg-black rounded-md text-white  hover:text-orange-300 transition duration-300" href="https://www.swiggy.com/corporate/">Sign in</a>
           <a href="https://swiggy.com/checkout" className=" hover:text-orange-300 transition duration-300">Cart</a>
        </div>
    </div>
       </div>
        </>
    )
}

export default HeaderRestaurant;