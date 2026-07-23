import Content1Card from "./Content1Card";

function Content1(){
  const cities = [
  { id: 1, name: "bangalore" },
  { id: 2, name: "gurgaon" },
  { id: 3, name: "hyderabad" },
  { id: 4, name: "delhi" },
  { id: 5, name: "mumbai" },
  { id: 6, name: "pune" },
  { id: 7, name: "kolkata" },
  { id: 8, name: "chennai" },
  { id: 9, name: "ahmedabad" },
  { id: 10, name: "chandigarh" },
  { id: 11, name: "jaipur" },
  { id: 12, name: "kochi" },
  { id: 13, name: "coimbatore" },
  { id: 14, name: "lucknow" },
  { id: 15, name: "nagpur" },
  { id: 16, name: "vadodara" },
  { id: 17, name: "indore" },
  { id: 18, name: "guwahati" },
  { id: 19, name: "vizag" }
];
    return (
        <>
         <div className="mt-20 mx-31">
           
           <div className="text-[rgba(2, 6, 12, 0.92)] text-6 tracking-[-0.6px] leading-[26px] text-2xl font-[700]"> Cities with food delivery</div>
           <div className="mt-3 flex flex-wrap gap-4">

              {cities.map((cityData)=><Content1Card key={cityData.id} city={cityData.name}></Content1Card>)}

           </div>
        
         </div>
        
        </>
    )
}

export default Content1;