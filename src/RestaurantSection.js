import RestaurantCard from "./RestaurantCard";

function RestaurantSection({RestaurantData}) {
    
  return (
    <div className="mx-32 mt-40">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold"> 
            Top restaurant chain in delhi for you
        </h1>

        <div className="flex gap-3">
          <button className="w-10 h-10 rounded-full bg-gray-200">
            ←
          </button>

          <button className="w-10 h-10 rounded-full bg-gray-200">
            →
          </button>
        </div>
      </div>

      <div className="flex gap-8 overflow-x-auto mt-8 scrollbar-hide">

       {
  RestaurantData?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants?.map(
    (restdata) => (
      <RestaurantCard
        key={restdata?.info?.id}
        restId={restdata?.info?.id}
        imageLink={restdata?.info?.cloudinaryImageId}
        name={restdata?.info?.name}
        offer={restdata?.info?.aggregatedDiscountInfoV3?.header}
        rating={restdata?.info?.avgRatingString}
        restaurantTiming={restdata?.info?.availability?.nextCloseTime}
        cuisines={restdata?.info?.cuisines}
        area={restdata?.info?.areaName}
        anchorLink={restdata?.cta?.link}
        menuRouteLink={restdata?.cta?.link}
      />
    )
  )
}

      </div>
    </div>
  );
}

export default RestaurantSection;