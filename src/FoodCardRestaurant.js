

function FoodCardRestaurant({imageLink,url,text}){



    return (
        <>
         <a className="flex-shrink-0" href={url}>
            <img className="h-50 w-40 aspect-auto object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+imageLink}></img>
            <p className="text-center">{text}</p>
        </a>
        </>
    )
}
export default FoodCardRestaurant;