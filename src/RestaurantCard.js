import { Link } from "react-router-dom";


function RestaurantCard({restId,name,imageLink,offer,rating,restaurantTiming,cuisines,area,anchorLink,menuRouteLink}){

    


    return (
        <>
   <Link to={`/city/delhi/${restId}`}>
   <div className="w-[280px] cursor-pointer flex-shrink-0 hover:scale-95 transition-transform duration-200">

    <div className="relative">
      <img
        src={"https://media-assets.swiggy.com/swiggy/image/upload/"+imageLink}
        alt={name}
        className="w-full h-[180px] object-cover rounded-2xl"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent rounded-2xl" />

      <div className="absolute bottom-3 left-3 text-white font-extrabold text-2xl">
        {offer}
      </div>
    </div>

    <div className="mt-3 px-1">
      <h2 className="font-bold text-xl">
        {name}
      </h2>

      <div className="flex gap-2 font-semibold">
        <span>⭐ {rating}</span>
        <span>•</span>
        <span>{restaurantTiming}</span>
      </div>

      <p>{cuisines.join(",")}</p>
      <p>{area}</p>
    </div>

  </div>
   </Link>
  

        </>
    )
}
export default RestaurantCard;