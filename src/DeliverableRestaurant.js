import DeliverableRestaurantCard from "./DeliverableRestaurantCard";


function DeliverableRestaurant({RData}){



    return (
        <>
        
        
        <div className="max-w-[80%] mx-auto mt-12">

    <h1 className="text-4xl font-extrabold">
        Restaurants with online food delivery in Delhi
    </h1>

    <div className="flex gap-4 mt-8">
        <button className="px-5 py-3 border border-gray-300 rounded-full font-semibold">
            Sort By
        </button>
    </div>

    <div className="flex flex-wrap gap-x-8 gap-y-10 mt-10">
        {
            RData?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants?.map((restdata)=>(
                <DeliverableRestaurantCard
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
             />
            )) 
        }
    </div>

</div>
        
        
        
        </>
    )
}
export default DeliverableRestaurant;