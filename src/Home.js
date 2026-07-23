import Header from "./Header";
import FoodCart from "./FoodCart";
import GroceryCard from "./GroceryCard";
import DineCard from "./DineCard";
import DineCart from "./DineCart";
import SwiggyAppImage from "./SwiggyAppImage";
import Content1 from "./Content1";
import Content2 from "./Content2";
import Footer from "./Footer";
import GroceryCart from "./GroceryCart";


function Home(){



    return (
        <>
           <Header></Header>
            <FoodCart></FoodCart>
            <GroceryCart></GroceryCart>
            <DineCart></DineCart>
            <SwiggyAppImage></SwiggyAppImage>
            <Content1></Content1>
            <Content2></Content2>
            <Footer></Footer>
        </>
    )
}
export default Home;