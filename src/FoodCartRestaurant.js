import FoodCardRestaurant from "./FoodCardRestaurant";
import styling from "./styling.css"
function FoodCartRestaurant({RestData}){



    return (
        <>

         <div className="mt-30">
             <div className="flex justify-between items-center mx-45">
        <h1 className="text-4xl font-bold"> 
            Order our Best Food Option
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
        <div className="max-w-[80%] p-1 flex gap-3 overflow-hidden overflow-x-auto scrollbar-hide mx-auto ">
            {
                RestData?.data?.cards[0]?.card?.card?.imageGridCards?.info.map((Restdata)=><FoodCardRestaurant key={Restdata?.id} imageLink={Restdata?.imageId} url={Restdata?.action?.link} text={Restdata?.action?.text} ></FoodCardRestaurant>)
            }
        </div>
        </div>

        </>
    )
}
export default FoodCartRestaurant;