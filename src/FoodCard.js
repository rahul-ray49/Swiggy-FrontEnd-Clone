function FoodCard({fooddata}){



    return (
        <>
        <a className="flex-shrink-0" href={fooddata?.action?.link}>
            <img className="h-50 w-40 aspect-auto object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+fooddata.imageId}></img>
        </a>
        
        </>
    )
}
export default FoodCard;