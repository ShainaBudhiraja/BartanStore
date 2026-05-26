import { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import { RadioButton } from "primereact/radiobutton";
import assets from "../../assets/assets";

const Shipping = () => {

    const [activeStep, setActiveStep] = useState(1);

    const [payment, setPayment] = useState("card");
    const [sameAddress, setSameAddress] = useState(true);

    // STEP ACTIVE STYLE
    const stepClass = (step) => {
        return activeStep === step
            ? "tw:bg-primary tw:text-white tw:border-primary"
            : "tw:border tw:border-[#0B3B36] tw:text-[#0B3B36] tw:bg-transparent";
    };

    // STEP HEADING STYLE
    const headingClass = (step) => {
        return activeStep === step
            ? "tw:text-primary"
            : "tw:text-[#70827E]";
    };

    return (
        <div className="tw:min-h-screen tw:bg-[#f5f5f5] tw:px-4 tw:py-8 tw:sm:px-6 tw:md:px-12 tw:lg:px-20 tw:overflow-hidden">

            <div className="tw:max-w-full tw:2xl:max-w-350 tw:mx-auto tw:grid tw:grid-cols-1 tw:lg:grid-cols-[1fr_360px] tw:gap-8">

                {/* LEFT SIDE */}
                <div>

                    <h1 className="tw:text-[34px] tw:sm:text-[42px] tw:md:text-[52px] tw:font-semibold tw:text-[#0B3B36] tw:mb-8 tw:font-playfair">
                        Secure Checkout
                    </h1>

                    {/* SHIPPING ADDRESS */}
                    <div
                        onClick={() => setActiveStep(1)}
                        className="tw:bg-white tw:rounded-md tw:p-5 tw:sm:p-6 tw:mb-6 tw:border tw:border-[#eeeeee] tw:cursor-pointer"
                    >

                        <div className="tw:flex tw:items-center tw:gap-3 tw:mb-6">

                            <div
                                className={`tw:w-7 tw:h-7 tw:rounded-full tw:flex tw:items-center tw:justify-center tw:text-xs tw:font-medium ${stepClass(1)}`}
                            >
                                1
                            </div>

                            <h2
                                className={`tw:text-[24px] tw:sm:text-[30px] tw:font-semibold ${headingClass(1)}`}
                            >
                                Shipping Address
                            </h2>
                        </div>

                        <div className="tw:grid tw:grid-cols-1 tw:md:grid-cols-2 tw:gap-5 tw:mb-5">

                            <div>
                                <label className="tw:text-[11px] tw:uppercase tw:tracking-wide tw:text-gray-500 tw:block tw:mb-2">
                                    First Name
                                </label>

                                <InputText
                                    placeholder="Enter your first name"
                                    className="tw:w-full tw:border-0! tw:border-b! tw:border-gray-300! tw:rounded-none! tw:focus:shadow-none!"
                                />
                            </div>

                            <div>
                                <label className="tw:text-[11px] tw:uppercase tw:tracking-wide tw:text-gray-500 tw:block tw:mb-2">
                                    Last Name
                                </label>

                                <InputText
                                    placeholder="Enter your last name"
                                    className="tw:w-full tw:border-0! tw:border-b! tw:border-gray-300! tw:rounded-none! tw:focus:shadow-none!"
                                />
                            </div>
                        </div>

                        <div className="tw:mb-5">

                            <label className="tw:text-[11px] tw:uppercase tw:tracking-wide tw:text-gray-500 tw:block tw:mb-2">
                                Street Address
                            </label>

                            <InputText
                                placeholder="House number and street name"
                                className="tw:w-full tw:border-0! tw:border-b! tw:border-gray-300! tw:rounded-none! tw:focus:shadow-none!"
                            />
                        </div>

                        <div className="tw:grid tw:grid-cols-1 tw:md:grid-cols-2 tw:gap-5">

                            <div>
                                <label className="tw:text-[11px] tw:uppercase tw:tracking-wide tw:text-gray-500 tw:block tw:mb-2">
                                    City
                                </label>

                                <InputText
                                    placeholder="Town / City"
                                    className="tw:w-full tw:border-0! tw:border-b! tw:border-gray-300! tw:rounded-none! tw:focus:shadow-none!"
                                />
                            </div>

                            <div className="tw:mb-5">
                                <label className="tw:text-[11px] tw:uppercase tw:tracking-wide tw:text-gray-500 tw:block tw:mb-2">
                                    Postcode
                                </label>

                                <InputText
                                    placeholder="ZIP / Postcode"
                                    className="tw:w-full tw:border-0! tw:border-b! tw:border-gray-300! tw:rounded-none! tw:focus:shadow-none!"
                                />
                            </div>
                        </div>
                        <div className="tw:mb-5">

                            <label className="tw:text-[11px] tw:uppercase tw:tracking-wide tw:text-gray-500 tw:block tw:mb-2">
                                Phone Number
                            </label>

                            <InputText
                                placeholder="Phone Number"
                                className="tw:w-full tw:border-0! tw:border-b! tw:border-gray-300! tw:rounded-none! tw:focus:shadow-none!"
                            />
                        </div>
                    </div>

                    {/* BILLING DETAILS */}
                    <div
                        onClick={() => setActiveStep(2)}
                        className="tw:bg-white tw:rounded-md tw:p-5 tw:sm:p-6 tw:mb-6 tw:border tw:border-[#eeeeee] tw:cursor-pointer"
                    >

                        <div className="tw:flex tw:items-center tw:gap-3 tw:mb-4">

                            <div
                                className={`tw:w-7 tw:h-7 tw:rounded-full tw:flex tw:items-center tw:justify-center tw:text-xs tw:font-medium ${stepClass(2)}`}
                            >
                                2
                            </div>

                            <h2
                                className={`tw:text-[24px] tw:sm:text-[30px] tw:font-semibold ${headingClass(2)}`}
                            >
                                Billing Details
                            </h2>
                        </div>

                        <div className="tw:flex tw:items-center tw:gap-2">

                            <Checkbox
                                inputId="same"
                                checked={sameAddress}
                                onChange={(e) => setSameAddress(e.checked)}
                            />

                            <label
                                htmlFor="same"
                                className="tw:text-sm tw:text-[#4b4b4b]"
                            >
                                Billing address same as shipping
                            </label>
                        </div>
                    </div>

                    {/* PAYMENT METHOD */}
                    <div
                        onClick={() => setActiveStep(3)}
                        className="tw:bg-white tw:rounded-md tw:p-5 tw:sm:p-6 tw:border tw:border-[#eeeeee] tw:cursor-pointer"
                    >

                        <div className="tw:flex tw:items-center tw:gap-3 tw:mb-6">

                            <div
                                className={`tw:w-7 tw:h-7 tw:rounded-full tw:flex tw:items-center tw:justify-center tw:text-xs tw:font-medium ${stepClass(3)}`}
                            >
                                3
                            </div>

                            <h2
                                className={`tw:text-[24px] tw:sm:text-[30px] tw:font-semibold ${headingClass(3)}`}
                            >
                                Payment Method
                            </h2>
                        </div>

                        {/* PAYMENT OPTIONS */}
                        <div className="tw:flex tw:flex-col tw:sm:flex-row tw:gap-4 tw:mb-8">

                            {/* CARD */}
                            <div
                                onClick={() => setPayment("card")}
                                className={`tw:flex tw:items-center tw:gap-3 tw:border tw:px-5 tw:py-4 tw:rounded-sm tw:cursor-pointer tw:w-full tw:sm:w-55
                                ${payment === "card"
                                        ? "tw:border-[#b89d53] tw:bg-[#fffdf7]"
                                        : "tw:border-[#dddddd]"
                                    }`}
                            >

                                <RadioButton checked={payment === "card"} />

                                <i className="pi pi-credit-card tw:text-[#8b6d1f]"></i>

                                <span className="tw:text-sm tw:text-[#555]">
                                    CREDIT CARD
                                </span>
                            </div>

                            {/* PAYPAL */}
                            <div
                                onClick={() => setPayment("paypal")}
                                className={`tw:flex tw:items-center tw:gap-3 tw:border tw:px-5 tw:py-4 tw:rounded-sm tw:cursor-pointer tw:w-full tw:sm:w-55
                                ${payment === "paypal"
                                        ? "tw:border-[#b89d53] tw:bg-[#fffdf7]"
                                        : "tw:border-[#dddddd]"
                                    }`}
                            >

                                <RadioButton checked={payment === "paypal"} />

                                <i className="pi pi-wallet tw:text-gray-500"></i>

                                <span className="tw:text-sm tw:text-[#555]">
                                    PAYPAL
                                </span>
                            </div>
                        </div>

                        {/* CARD DETAILS */}
                        <div className="tw:mb-5">

                            <label className="tw:text-[11px] tw:uppercase tw:tracking-wide tw:text-gray-500 tw:block tw:mb-2">
                                Card Number
                            </label>

                            <InputText
                                placeholder="0000 0000 0000 0000"
                                className="tw:w-full tw:border-0! tw:border-b! tw:border-gray-300! tw:rounded-none! tw:focus:shadow-none!"
                            />
                        </div>

                        <div className="tw:grid tw:grid-cols-1 tw:sm:grid-cols-2 tw:gap-5">

                            <div>
                                <label className="tw:text-[11px] tw:uppercase tw:tracking-wide tw:text-gray-500 tw:block tw:mb-2">
                                    Expiry Date
                                </label>

                                <InputText
                                    placeholder="MM / YY"
                                    className="tw:w-full tw:border-0! tw:border-b! tw:border-gray-300! tw:rounded-none! tw:focus:shadow-none!"
                                />
                            </div>

                            <div>
                                <label className="tw:text-[11px] tw:uppercase tw:tracking-wide tw:text-gray-500 tw:block tw:mb-2">
                                    CVC
                                </label>

                                <InputText
                                    placeholder="123"
                                    className="tw:w-full tw:border-0! tw:border-b! tw:border-gray-300! tw:rounded-none! tw:focus:shadow-none!"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="tw:bg-white tw:rounded-md tw:shadow-md tw:border tw:border-[#ececec] tw:p-5 tw:sm:p-6 tw:h-fit">

                    <h2 className="tw:text-[28px] tw:sm:text-[32px] tw:font-semibold tw:text-[#0B3B36] tw:mb-6">
                        Order Summary
                    </h2>

                    <div className="tw:flex tw:gap-4 tw:mb-5">

                        <img
                            src={assets.Checkout1}
                            alt="product"
                            className="tw:w-16 tw:h-16 tw:rounded-md tw:object-cover"
                        />

                        <div className="tw:flex-1">

                            <h4 className="tw:text-[15px] tw:text-[#333] tw:leading-5">
                                Precision Induction Pan
                            </h4>

                            <p className="tw:text-xs tw:text-gray-500 tw:mt-1">
                                Qty 1
                            </p>

                            <p className="tw:text-[#8b6d1f] tw:font-medium tw:mt-1">
                                ₹185.00
                            </p>
                        </div>
                    </div>

                    <div className="tw:flex tw:gap-4 tw:mb-7">

                        <img
                            src={assets.Checkout2}
                            alt="product"
                            className="tw:w-16 tw:h-16 tw:rounded-md tw:object-cover"
                        />

                        <div className="tw:flex-1">

                            <h4 className="tw:text-[15px] tw:text-[#333] tw:leading-5">
                                Ceramic Matte Set
                            </h4>

                            <p className="tw:text-xs tw:text-gray-500 tw:mt-1">
                                Qty 1
                            </p>

                            <p className="tw:text-[#8b6d1f] tw:font-medium tw:mt-1">
                                ₹420.00
                            </p>
                        </div>
                    </div>

                    <div className="tw:border-t tw:border-b tw:border-[#ececec] tw:py-5 tw:space-y-3">

                        <div className="tw:flex tw:justify-between tw:text-sm">
                            <span className="tw:text-gray-500">
                                Subtotal
                            </span>

                            <span>₹605.00</span>
                        </div>

                        <div className="tw:flex tw:justify-between tw:text-sm">
                            <span className="tw:text-gray-500">
                                Shipping
                            </span>

                            <span className="tw:text-[#8b6d1f] tw:font-medium">
                                Free
                            </span>
                        </div>

                        <div className="tw:flex tw:justify-between tw:text-sm">
                            <span className="tw:text-gray-500">
                                Estimated Tax
                            </span>

                            <span>₹48.40</span>
                        </div>
                    </div>

                    <div className="tw:flex tw:justify-between tw:items-center tw:py-5">

                        <span className="tw:text-[24px] tw:sm:text-[26px] tw:font-semibold tw:text-[#0B3B36]">
                            Total
                        </span>

                        <span className="tw:text-[26px] tw:sm:text-[28px] tw:font-semibold tw:text-[#0B3B36]">
                            ₹653.40
                        </span>
                    </div>

                    <Button
                        label="PLACE ORDER"
                        className="tw:w-full tw:bg-[#003b36]! tw:border-none! tw:py-3! tw:text-sm! tw:tracking-wide! tw:focus:shadow-none!"
                    />

                    <div className="tw:mt-6 tw:space-y-4">

                        <div className="tw:flex tw:items-center tw:gap-3 tw:text-sm tw:text-gray-500">

                            <i className="pi pi-shield tw:text-[#8b6d1f]"></i>

                            <span>
                                Secure SSL encrypted payment processing
                            </span>
                        </div>

                        <div className="tw:flex tw:items-center tw:gap-3 tw:text-sm tw:text-gray-500">

                            <i className="pi pi-verified tw:text-[#8b6d1f]"></i>

                            <span>
                                2-Year Culinary Excellence Guarantee
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shipping;