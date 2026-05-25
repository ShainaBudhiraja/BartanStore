import assets from "../../assets/assets"

const ProductArt = () => {
    return (
        <div className="tw:bg-teritary tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-16 tw:overflow-hidden">

            <div className="tw:max-w-full tw:2xl:max-w-350 tw:mx-auto">

                {/* HEADING */}
                <div className="tw:text-center tw:mb-10 tw:sm:mb-12">

                    <h2 className="tw:text-primary tw:font-playfair tw:font-medium tw:leading-tight tw:max-w-full tw:lg:max-w-225 tw:mx-auto tw:text-[34px] tw:sm:text-[42px] tw:md:text-[52px] tw:lg:text-[64px]">
                        Engineered for the Art of Slow Living
                    </h2>
                </div>

                {/* CONTENT */}
                <div className="tw:flex tw:flex-col tw:lg:flex-row tw:items-start tw:gap-8 tw:lg:gap-12">

                    {/* LEFT IMAGE */}
                    <div className="tw:w-full tw:lg:w-[48%]">

                        <img
                            src={assets.Details6}
                            alt="Cooking"
                            className="tw:w-full tw:h-80 tw:sm:h-112.5 tw:md:h-137.5 tw:lg:h-190 tw:object-cover tw:rounded-xl"
                        />
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="tw:w-full tw:lg:w-[52%] tw:flex tw:flex-col">

                        {/* QUOTE */}
                        <h1 className="tw:font-playfair tw:font-semibold tw:text-primary tw:leading-tight tw:mb-6 tw:text-[20px] tw:sm:text-[23px] tw:md:text-[30px] tw:lg:text-[35px]">
                            "The CulinaProbe isn't just a tool; it's an heirloom. We spent eighteen months perfecting the weight balance alone."
                        </h1>

                        {/* DESCRIPTION */}
                        <p className="tw:text-fifth tw:font-montserrat tw:leading-relaxed tw:max-w-full tw:mb-6 tw:text-[15px] tw:sm:text-[16px] tw:md:text-[18px]">
                            Our journey began in a small forge in Florence, where the tradition of
                            metalwork meets the cutting edge of digital thermal dynamics. Every
                            CulinaProbe Gen 2 features a solid copper core—the most efficient thermal
                            conductor available—encased in 316L medical-grade stainless steel.
                        </p>

                        <p className="tw:text-fifth tw:font-montserrat tw:leading-relaxed tw:max-w-full tw:mb-10 tw:text-[15px] tw:sm:text-[16px] tw:md:text-[18px]">
                            The handle is hand-finished with a PVD coating that resists high
                            temperatures while providing a tactile, non-slip grip.
                        </p>

                        {/* FEATURES */}
                        <ul className="tw:flex tw:flex-col tw:gap-5">

                            <li className="tw:flex tw:items-start tw:gap-4">

                                <span className="tw:w-3 tw:h-3 tw:bg-[#C9A227] tw:rounded-full tw:mt-2 tw:shrink-0"></span>

                                <span className="tw:text-[16px] tw:sm:text-[18px] tw:md:text-[20px] tw:font-semibold tw:text-[#2B2B2B] tw:font-montserrat tw:leading-relaxed">
                                    Hand-forged Copper Sensor Core
                                </span>
                            </li>

                            <li className="tw:flex tw:items-start tw:gap-4">

                                <span className="tw:w-3 tw:h-3 tw:bg-[#C9A227] tw:rounded-full tw:mt-2 tw:shrink-0"></span>

                                <span className="tw:text-[16px] tw:sm:text-[18px] tw:md:text-[20px] tw:font-semibold tw:text-[#2B2B2B] tw:font-montserrat tw:leading-relaxed">
                                    Industrial-Luxe PVD Finish
                                </span>
                            </li>

                            <li className="tw:flex tw:items-start tw:gap-4">

                                <span className="tw:w-3 tw:h-3 tw:bg-[#C9A227] tw:rounded-full tw:mt-2 tw:shrink-0"></span>

                                <span className="tw:text-[16px] tw:sm:text-[18px] tw:md:text-[20px] tw:font-semibold tw:text-[#2B2B2B] tw:font-montserrat tw:leading-relaxed">
                                    Zero-Lag Digital Calibration
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductArt