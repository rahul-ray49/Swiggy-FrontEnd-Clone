import { dineoutRestaurants } from "./Utils/DineData";
import DineCard from "./DineCard";
import styling from "./styling.css"



function DineCart(){


 console.log(dineoutRestaurants);

    return (
        <>
        <div className="max-w-[80%] mx-auto mt-40">
            <h1 className="text-3xl text-black font-extrabold mb-4">Seach Best Restaurants near You!!</h1>
          <div className="flex flex-nowrap overflow-x-auto scrollbar-hide gap-5">
          {dineoutRestaurants.map((dinedata)=><DineCard key={dinedata?.info?.id} dinedata={dinedata}></DineCard>)}

        </div>
        </div>
       
        </>
    )
}
export default DineCart;