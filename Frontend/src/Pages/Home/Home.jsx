import HeroSection from "../../Components/HeroSection/HeroSection"
import Curated from "../../Components/Curated/Curated"
import Explore from "../../Components/Explore/Explore"
import Offer from "../../Components/Offer/Offer"
import Trusted from "../../Components/Trusted/Trusted"
import Subscribe from "../../Components/Subscribe/Subscribe"
import HomeFooter from "../../Components/HomeFooter/HomeFooter"
import Navbar from "../../Components/Navbar/Navbar"

const Home = () => {
    return (
        <div>
            <Navbar/>
            <HeroSection/>
            <Curated/>
            <Explore/>
            <Offer/>
            <Trusted/>
            <Subscribe/>
            <HomeFooter/>
        </div>
    )
}

export default Home
