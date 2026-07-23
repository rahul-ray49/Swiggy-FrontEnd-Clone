import { Link } from "react-router-dom";


function DeliverableRestaurantCard({restId,name,imageLink,offer,rating,restaurantTiming,cuisines,area,anchorLink}){

return(
    <>
    <Link to={`/city/delhi/${restId}`}> 
     <div className="w-[273px] cursor-pointer group">

      {/* Image */}
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={"https://media-assets.swiggy.com/swiggy/image/upload/"+imageLink}
          className="w-full h-[182px] object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        <p className="absolute bottom-2 left-3 text-white text-2xl font-black">
          {offer}
        </p>
      </div>

      {/* Content */}
      <div className="mt-3">
        <h2 className="font-bold text-xl truncate">
          {name}
        </h2>

        <div className="flex items-center gap-2 font-semibold">
          <span>⭐</span>
          <span>{rating}</span>
          <span>•</span>
          <span>{restaurantTiming}</span>
        </div>

        <p className="text-gray-500 truncate">
          {cuisines?.join(", ")}
        </p>

        <p className="text-gray-500">
          {area}
        </p>
      </div>
    </div>
    </Link>
    </>
)



}
export default DeliverableRestaurantCard;