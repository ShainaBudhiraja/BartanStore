import Navbar from '../../Components/Navbar/Navbar'
import AboutHero from "../../Components/AboutHero/AboutHero"
import Mission from "../../Components/Mission/Mission"
import Mastery from "../../Components/Mastery/Mastery"
import Sustainable from "../../Components/Sustainable/Sustainable"
import JoinCircle from "../../Components/JoinCircle/JoinCircle"
import HomeFooter from '../../Components/HomeFooter/HomeFooter'

const AboutUs = () => {
    return (
        <div>
            <Navbar/>
            <AboutHero/>
            <Mission/>
            <Mastery/>
            <Sustainable/>
            <JoinCircle/>
            <HomeFooter/>
        </div>
    )
}

export default AboutUs
