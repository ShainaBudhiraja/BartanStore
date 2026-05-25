import assets from "../../assets/assets";
import { Button } from "primereact/button";
import { Rating } from "primereact/rating";
import { useState } from "react";

const ProductHero = () => {

    const [value] = useState(5);

    const thumbnails = [
        assets.Details2,
        assets.Details3,
        assets.Details4,
        assets.Details5,
    ];

    const [selectedImage, setSelectedImage] = useState(assets.Details1);

    return (
        <div className="tw:bg-teritary tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-16 tw:overflow-hidden">

            <div className="tw:max-w-full tw:2xl:max-w-350 tw:mx-auto tw:flex tw:flex-col tw:lg:flex-row tw:gap-10 tw:lg:gap-14">

                {/* LEFT SIDE */}
                <div className="tw:w-full tw:lg:w-[48%]">

                    {/* MAIN IMAGE */}
                    <div className="tw:w-full tw:overflow-hidden tw:rounded-sm">

                        <img
                            src={selectedImage}
                            alt="Product"
                            className="tw:w-full tw:h-80 tw:sm:h-112.5 tw:md:h-137.5 tw:object-cover"
                        />
                    </div>

                    {/* THUMBNAILS */}
                    <div className="tw:flex tw:flex-wrap tw:gap-3 tw:sm:gap-4 tw:mt-4">

                        {thumbnails.map((item, index) => (
                            <div
                                key={index}
                                onClick={() => setSelectedImage(item)}
                                className={`tw:w-17.5 tw:h-17.5 tw:sm:w-22.5 tw:sm:h-22.5 tw:cursor-pointer tw:border-2 tw:overflow-hidden tw:transition

                                    ${selectedImage === item
                                        ? "tw:border-white"
                                        : "tw:border-transparent"
                                    }`}
                            >

                                <img
                                    src={item}
                                    alt="Thumbnail"
                                    className="tw:w-full tw:h-full"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="tw:w-full tw:lg:w-[52%] tw:flex tw:flex-col">

                    {/* TAG */}
                    <p className="tw:text-secondary tw:tracking-[3px] tw:uppercase tw:text-[12px] tw:sm:text-[13px] tw:font-semibold tw:mb-3">
                        Professional Grade
                    </p>

                    {/* TITLE */}
                    <h1 className="tw:font-playfair tw:font-semibold tw:text-primary tw:leading-tight tw:mb-5 tw:text-[38px] tw:sm:text-[48px] tw:md:text-[58px] tw:lg:text-[70px]">
                        CulinaProbe Gen 2
                    </h1>

                    {/* RATING */}
                    <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-3 tw:mb-6">

                        <Rating
                            value={value}
                            readOnly
                            cancel={false}
                            pt={{
                                onIcon: {
                                    className: "tw:text-[#D4A017]"
                                }
                            }}
                        />

                        <span className="tw:text-[#6D746F] tw:text-[13px] tw:sm:text-[14px]">
                            (124 Master Chef Reviews)
                        </span>
                    </div>

                    {/* PRICE */}
                    <p className="tw:text-primary tw:font-playfair tw:mb-8 tw:text-[36px] tw:sm:text-[44px] tw:md:text-[52px]">
                        ₹289.00
                    </p>

                    {/* DESCRIPTION */}
                    <p className="tw:text-fifth tw:font-montserrat tw:leading-relaxed tw:max-w-full tw:lg:max-w-155 tw:mb-10 tw:text-[15px] tw:sm:text-[16px] tw:md:text-[18px]">
                        The ultimate precision instrument for the modern epicurean.
                        CulinaProbe Gen 2 combines aerospace-grade thermal sensors
                        with our signature copper-forged core, delivering accuracy within
                        0.1°C in under a second.
                    </p>

                    {/* FEATURES */}
                    <div className="tw:border-y tw:border-[#E7E2B8] tw:py-6 tw:mb-10">

                        <div className="tw:grid tw:grid-cols-1 tw:sm:grid-cols-2 tw:gap-6">

                            <div>
                                <p className="tw:text-secondary tw:text-[11px] tw:tracking-[2px] tw:uppercase tw:mb-1">
                                    Accuracy
                                </p>

                                <h4 className="tw:text-primary tw:font-semibold tw:text-[15px]">
                                    ± 0.1°C Precision
                                </h4>
                            </div>

                            <div>
                                <p className="tw:text-secondary tw:text-[11px] tw:tracking-[2px] tw:uppercase tw:mb-1">
                                    Range
                                </p>

                                <h4 className="tw:text-primary tw:font-semibold tw:text-[15px]">
                                    -50°C to 300°C
                                </h4>
                            </div>

                            <div>
                                <p className="tw:text-secondary tw:text-[11px] tw:tracking-[2px] tw:uppercase tw:mb-1">
                                    Battery Life
                                </p>

                                <h4 className="tw:text-primary tw:font-semibold tw:text-[15px]">
                                    40 Hours Per Charge
                                </h4>
                            </div>

                            <div>
                                <p className="tw:text-secondary tw:text-[11px] tw:tracking-[2px] tw:uppercase tw:mb-1">
                                    Connectivity
                                </p>

                                <h4 className="tw:text-primary tw:font-semibold tw:text-[15px]">
                                    Bluetooth 5.2 Ultra
                                </h4>
                            </div>
                        </div>
                    </div>

                    {/* BUTTONS */}
                    <div className="tw:flex tw:flex-col tw:gap-4">

                        {/* ADD TO CART */}
                        <Button
                            label="ADD TO CART"
                            className="tw:w-full tw:bg-primary! tw:border-none! tw:rounded-none! tw:py-4! tw:text-white tw:tracking-[2px] tw:text-[13px] tw:font-medium! tw:focus:shadow-none!"
                        />

                        {/* BUY + WISHLIST */}
                        <div className="tw:flex tw:flex-col tw:sm:flex-row tw:gap-4">

                            <Button
                                label="BUY NOW"
                                className="tw:w-full tw:sm:w-1/2 tw:bg-transparent! tw:text-secondary! tw:border! tw:border-secondary! tw:rounded-none! tw:py-4! tw:tracking-[2px] tw:text-[13px] tw:font-medium! tw:focus:shadow-none!"
                            />

                            <Button
                                className="tw:w-full tw:sm:w-1/2 tw:bg-transparent! tw:text-fifth! tw:border! tw:border-[#CCD9B3]! tw:rounded-none! tw:py-4! tw:tracking-[2px] tw:text-[13px] tw:font-medium! tw:focus:shadow-none!"
                            >
                                <i className="pi pi-heart tw:mr-2"></i>
                                WISHLIST
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductHero;