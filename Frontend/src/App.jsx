import {Routes,Route} from 'react-router-dom'
import Home from "./Pages/Home/Home"
import Checkout from "./Pages/Checkout/Checkout"
import Shop from "./Pages/Shop/Shop"
import Category from "./Pages/Category/Category"
import AboutUs from "./Pages/AboutUs/AboutUs"
import Login from "./Pages/Login/Login"
import Registration from "./Pages/Registration/Registration"
import ProfileAccount from "./Pages/ProfileAccount/ProfileAccount"
import ProductDetails from "./Pages/ProductDetails/ProductDetails"
import Cart from './Pages/Cart/Cart'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/home" element={<Home/>}/>
        <Route path="/shop" element={<Shop/>} />
        <Route path="/aboutUs" element={<AboutUs/>} />
        <Route path="/checkout" element={<Checkout/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/category" element={<Category/>} />
        <Route path="/registration" element={<Registration/>} />
        <Route path="/profileAccount" element={<ProfileAccount/>} />
        <Route path="/productDetails" element={<ProductDetails/>} />
      </Routes>
    </div>
  )
}

export default App;
