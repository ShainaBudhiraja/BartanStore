import ProductHero from "../../Components/ProductHero/ProductHero"
import ProductComplements from "../../Components/ProductComplements/ProductComplements"
import ProductArt from "../../Components/ProductArt/ProductArt"
import Reviews from "../../Components/Reviews/Reviews"
import Navbar from '../../Components/Navbar/Navbar'
import HomeFooter from "../../Components/HomeFooter/HomeFooter"

const ProductDetails = () => {
    return (
        <div>
            <Navbar/>
            <ProductHero/>
            <ProductComplements/>
            <ProductArt/>
            <Reviews/>
            <HomeFooter />
        </div>
    )
}

export default ProductDetails
