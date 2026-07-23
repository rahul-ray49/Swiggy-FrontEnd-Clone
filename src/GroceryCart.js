import {Grocery} from "./Utils/GroceryData"
import GroceryCard from "./GroceryCard"
import styling from "./styling.css"

function GroceryCart(){



    return (
        <>
        <div className="mt-30">
             <h1 className="max-w-[80%] mx-auto font-black text-3xl font-extrabold mb-1.5">Order our best Grocery options</h1>
        <div className="max-w-[80%] p-1 flex gap-5 overflow-hidden overflow-x-auto scrollbar-hide mx-auto p-5">
            {
                Grocery.map((grocerydata)=><GroceryCard key={grocerydata?.id} grocerydata={grocerydata}></GroceryCard>)
            }
        </div>
        </div>
       
        
        
        </>
    )
}
export default GroceryCart;