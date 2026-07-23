import {FoodData} from "./Utils/FoodData"
import FoodCard from "./FoodCard"
import styling from "./styling.css"

function FoodCart(){



    return (
        <>
        <div className="mt-30">
             <h1 className="max-w-[80%] mx-auto font-black text-3xl font-extrabold">Order our best food options</h1>
        <div className="max-w-[80%] p-1 flex gap-3 overflow-hidden overflow-x-auto scrollbar-hide mx-auto">
            {
                FoodData.map((fooddata)=><FoodCard key={fooddata?.id} fooddata={fooddata}></FoodCard>)
            }



        </div>
        </div>
       
        
        
        </>
    )
}
export default FoodCart;