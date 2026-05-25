import { Button } from "primereact/button";
import { InputNumber } from "primereact/inputnumber";
import assets from "../../assets/assets";
import Navbar from "../../Components/Navbar/Navbar";
import HomeFooter from "../../Components/HomeFooter/HomeFooter";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Cart = () => {

    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            title: "Precision Induction Pan",
            category: "Kitchenware / Professional",
            price: 185,
            quantity: 1,
            image: assets.Cart1
        },
        {
            id: 2,
            title: "Ceramic Set",
            category: "Dining / Stoneware",
            price: 320,
            quantity: 1,
            image: assets.Cart2
        },
        {
            id: 3,
            title: "Utensil Kit",
            category: "Tools / Copper Accents",
            price: 145,
            quantity: 1,
            image: assets.Cart3
        }
    ]);

    const updateQuantity = (id, type) => {
        setCartItems((prev) =>
            prev.map((item) => {
                if (item.id === id) {
                    return {
                        ...item,
                        quantity:
                            type === "increase"
                                ? item.quantity + 1
                                : Math.max(1, item.quantity - 1)
                    };
                }
                return item;
            })
        );
    };

    const removeItem = (id) => {
        setCartItems(cartItems.filter((item) => item.id !== id));
    };

    const subtotal = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    );

    const shipping = 25;
    const tax = 52;
    const total = subtotal + shipping + tax;

    return (
        <>
            <Navbar />
            <div className="tw:bg-[#F8F5EE] tw:min-h-screen tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-16 tw:overflow-hidden">
                <div className="tw:max-w-full tw:2xl:max-w-350 tw:mx-auto">
                    <div className="tw:mb-10">
                        <h1 className="tw:text-[#0D4037] tw:font-playfair tw:leading-tight tw:text-[34px] tw:sm:text-[42px] tw:md:text-[52px] tw:lg:text-[62px] tw:mb-3">
                            Your Selection
                        </h1>

                        <p className="tw:text-[#66726D] tw:text-[14px] tw:sm:text-[15px] tw:md:text-[16px] tw:leading-relaxed tw:max-w-155">
                            Review your curated collection of premium culinary tools before completing your epicurean journey.
                        </p>
                    </div>

                    <div className="tw:flex tw:flex-col tw:lg:flex-row tw:gap-8 tw:lg:gap-10">
                        <div className="tw:w-full tw:lg:w-[68%] tw:flex tw:flex-col tw:gap-5">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="tw:bg-white tw:p-4 tw:sm:p-5 tw:rounded-sm tw:flex tw:flex-col tw:sm:flex-row tw:justify-between tw:gap-5"
                                >
                                    <div className="tw:flex tw:flex-col tw:sm:flex-row tw:gap-5 tw:w-full">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="tw:w-full tw:sm:w-30 tw:h-55 tw:sm:h-30 tw:object-cover"
                                        />

                                        <div className="tw:flex tw:flex-col tw:justify-between tw:w-full">

                                            <div className="tw:flex tw:justify-between tw:gap-4">

                                                <div>
                                                    <h2 className="tw:text-[#0D4037] tw:font-playfair tw:text-[24px] tw:sm:text-[28px] tw:mb-1">
                                                        {item.title}
                                                    </h2>

                                                    <p className="tw:text-[#7A827E] tw:text-[11px] tw:tracking-[1px] tw:uppercase">
                                                        {item.category}
                                                    </p>
                                                </div>
                                                <Button
                                                    icon="pi pi-times"
                                                    onClick={() => removeItem(item.id)}
                                                    className="tw:bg-transparent! tw:border-none! tw:text-[#777]! tw:w-8! tw:h-8! tw:focus:shadow-none!"
                                                />
                                            </div>

                                            <div className="tw:flex tw:flex-col tw:sm:flex-row tw:sm:items-center tw:justify-between tw:gap-5 tw:mt-6">

                                                <div className="tw:flex tw:items-center tw:border tw:border-[#E5E1D8] tw:w-fit">

                                                    <Button
                                                        icon="pi pi-minus"
                                                        onClick={() => updateQuantity(item.id, "decrease")}
                                                        className="tw:bg-transparent! tw:border-none! tw:text-[#444]! tw:w-10! tw:h-10! tw:focus:shadow-none!"
                                                    />

                                                    <InputNumber
                                                        value={item.quantity}
                                                        showButtons={false}
                                                        inputClassName="tw:w-[45px] tw:text-center tw:border-none! tw:shadow-none!"
                                                        className="tw:border-none!"
                                                    />

                                                    <Button
                                                        icon="pi pi-plus"
                                                        onClick={() => updateQuantity(item.id, "increase")}
                                                        className="tw:bg-transparent! tw:border-none! tw:text-[#444]! tw:w-10! tw:h-10! tw:focus:shadow-none!"
                                                    />
                                                </div>

                                                <p className="tw:text-[#0D5A50] tw:font-playfair tw:text-[26px]">
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <button className="tw:text-[#D0A93B] tw:text-[13px] tw:tracking-[2px] tw:uppercase tw:text-left tw:mt-2">
                                ← Continue Shopping
                            </button>
                        </div>

                        <div className="tw:w-full tw:lg:w-[32%]">

                            <div className="tw:bg-[#F2EFC1] tw:p-6 tw:sm:p-8 tw:rounded-sm">

                                <h2 className="tw:text-[#0D4037] tw:font-playfair tw:text-[34px] tw:sm:text-[40px] tw:mb-8">
                                    Order Summary
                                </h2>

                                <div className="tw:flex tw:justify-between tw:text-[#5F6B66] tw:text-[15px] tw:mb-4">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>

                                <div className="tw:flex tw:justify-between tw:text-[#5F6B66] tw:text-[15px] tw:mb-4">
                                    <span>Estimated Shipping</span>
                                    <span>${shipping.toFixed(2)}</span>
                                </div>

                                <div className="tw:flex tw:justify-between tw:text-[#5F6B66] tw:text-[15px] tw:mb-8">
                                    <span>Tax</span>
                                    <span>${tax.toFixed(2)}</span>
                                </div>

                                <div className="tw:mb-8">

                                    <p className="tw:text-[#8A918D] tw:text-[11px] tw:tracking-[1px] tw:uppercase tw:mb-3">
                                        Coupon Code
                                    </p>

                                    <div className="tw:flex tw:flex-col tw:sm:flex-row tw:gap-3">

                                        <input
                                            type="text"
                                            placeholder="ENTER CODE"
                                            className="tw:w-full tw:border tw:border-[#D8D4B8] tw:bg-transparent tw:px-4 tw:py-3 tw:outline-none tw:text-[13px] placeholder:tw:text-[#B0B0A3]"
                                        />

                                        <Button
                                            label="Apply"
                                            className="tw:bg-transparent! tw:border-none! tw:text-[#D2A43C]! tw:text-[13px]! tw:tracking-[1px] tw:uppercase tw:focus:shadow-none!"
                                        />
                                    </div>
                                </div>

                                <div className="tw:border-t tw:border-[#DDD8B8] tw:pt-6 tw:flex tw:justify-between tw:items-center tw:mb-8">

                                    <span className="tw:text-[#0D4037] tw:font-playfair tw:text-[34px]">
                                        Total
                                    </span>

                                    <span className="tw:text-[#D2A43C] tw:font-playfair tw:text-[34px]">
                                        ${total.toFixed(2)}
                                    </span>
                                </div>

                                <Button
                                    label="PROCEED TO CHECKOUT →"
                                    onClick={() => navigate('/checkout')}
                                    className="tw:w-full tw:bg-[#003D36]! tw:border-none! tw:rounded-none! tw:text-white tw:tracking-[2px] tw:text-[13px] tw:py-4! tw:font-medium! tw:focus:shadow-none!"
                                />

                                <div className="tw:flex tw:justify-center tw:gap-5 tw:mt-8 tw:text-[#87A39A]">
                                    <i className="pi pi-shield tw:text-[14px]"></i>
                                    <i className="pi pi-credit-card tw:text-[14px]"></i>
                                    <i className="pi pi-lock tw:text-[14px]"></i>
                                </div>

                                <p className="tw:text-center tw:text-[#9FA99F] tw:text-[10px] tw:tracking-[1px] tw:uppercase tw:mt-4 tw:leading-relaxed">
                                    Secure checkout powered by Culina Smart
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <HomeFooter />
        </>
    );
};

export default Cart;