function GroceryCard({grocerydata}){



    return (
        <>
        <a className="flex-shrink-0" href={grocerydata?.action?.link}>
            <img className="h-50 w-40 aspect-auto " src={"https://media-assets.swiggy.com/swiggy/image/upload/"+grocerydata.imageId}></img>
           <h2 className="text-center text-black">{grocerydata.action.text}</h2>
        </a>
        
        </>
    )
}
export default GroceryCard;