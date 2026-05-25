import CategoryHero from "../../Components/CategoryHero/CategoryHero"
import CategoryMaterial from "../../Components/CategoryMaterial/CategoryMaterial"
import HomeFooter from "../../Components/HomeFooter/HomeFooter"
import Navbar from "../../Components/Navbar/Navbar"

const Category = () => {
    return (
        <div>
            <Navbar />
            <CategoryHero/>
            <CategoryMaterial/>
            <HomeFooter />
        </div>
    )
}

export default Category
