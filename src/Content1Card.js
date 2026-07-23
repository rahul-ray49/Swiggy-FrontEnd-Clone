

function Content1Card({city}){



    return (
        <>
           <a href={`https://www.swiggy.com/city/${city}`}>
            <div className="p-4 w-54 text-center font-[600] text-[14px] tracking-[-0.35px] leading-[18px] text-[rgba(2,6,12,0.75)] border border-[1.5px] border-[rgba(2,6,12,0.15)] rounded-md">
               Order food online in {city}
            </div> 
            </a>

        </>
    )

}
export default Content1Card;