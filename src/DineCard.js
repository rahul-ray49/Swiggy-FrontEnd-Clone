

function DineCard({dinedata}){


    return (
        <>
        <a href={dinedata?.cta?.link} className="flex-shrink-0">
            <div>
            <img className="w-81 h-47 object-cover rounded-tl-xl rounded-tr-xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+dinedata?.info?.mediaFiles[0]?.url}></img>
            <div className="max-w-[100%] mx-auto px-1 mt-2 font-medium">
                <div className="flex justify-between text-sm text-gray-500">
                    <p>{dinedata?.info?.cuisines.join(" . ")}</p>
                    <p>{dinedata?.info?.costForTwo}</p>
                </div>

                <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <p>{dinedata?.info?.locality},{dinedata?.info?.locationInfo?.city?.name}</p>
                   <p>{dinedata?.info?.locality,dinedata?.info?.distanceString}</p>
                </div>

                <div className="flex justify-between text-1 text-white rounded-md px-3 py-2 mt-3 bg-[#1BA672] ">
                  <p>{dinedata?.info?.vendorOffer?.info?.type} {dinedata?.info?.vendorOffer?.info?.title} {dinedata?.info?.vendorOffer?.info?.subtitle}</p>
                  <p>+{dinedata?.info?.vendorOffer?.offerCount} more</p>
                </div>
                <div className="mt-3 bg-[#C8F9E5] rounded-md">
                    <div className="text-[#1BA672] px-2 py-2">{dinedata?.info?.customerOffer?.info?.description}</div>
                </div>

                <div className="pt-3 text-[#5134B6] text-sm">Get extra 50 off using PAYTMUPI</div>

            </div>
        
        
        </div>

        </a>
        
        
        
        
        </>
    )
}
export default DineCard;