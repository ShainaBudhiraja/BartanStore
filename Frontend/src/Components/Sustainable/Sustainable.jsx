import assets from "../../assets/assets"

const Sustainable = () => {
    return (
        <div className="tw:bg-[#F8F5EE] tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-16 tw:overflow-hidden">

            <div className="tw:max-w-full tw:2xl:max-w-350 tw:mx-auto tw:grid tw:grid-cols-1 tw:lg:grid-cols-2 tw:gap-10 tw:lg:gap-16 tw:items-center">

                <div className="tw:w-full tw:max-w-full">

                    <h1 className="tw:font-playfair tw:text-[#0D4037] tw:leading-tight tw:text-[42px] tw:sm:text-[54px] tw:md:text-[70px] tw:lg:text-[82px] tw:xl:text-[96px] tw:mb-5">
                        Sustainable Innovation
                    </h1>

                    <p className="tw:text-[#4B5B56] tw:text-[15px] tw:sm:text-[16px] tw:md:text-[17px] tw:lg:text-[18px] tw:font-montserrat tw:leading-relaxed tw:max-w-full tw:lg:max-w-155 tw:mb-8 tw:sm:mb-10">
                        Precision isn't just about taste—it's about efficiency. Our smart induction technology reduces energy waste by 30%, ensuring that heat is applied exactly where and when it's needed.
                    </p>

                    <div className="tw:flex tw:flex-col tw:gap-6">

                        <div className="tw:flex tw:items-start tw:gap-4">
                            <div className="tw:mt-1 tw:shrink-0">
                                <i className="pi pi-sparkles tw:text-[#9C7B11] tw:text-[20px]"></i>
                            </div>

                            <div>
                                <h3 className="tw:text-[#0D4037] tw:font-semibold tw:tracking-[2px] tw:uppercase tw:text-[14px] tw:sm:text-[15px] tw:mb-1">
                                    Recycled Materials
                                </h3>

                                <p className="tw:text-[#5C6763] tw:text-[14px] tw:sm:text-[15px] tw:md:text-[16px] tw:leading-relaxed tw:max-w-130">
                                    90% of our aluminum and steel is sourced from recycled high-grade aerospace materials.
                                </p>
                            </div>
                        </div>

                        <div className="tw:flex tw:items-start tw:gap-4">
                            <div className="tw:mt-1 tw:shrink-0">
                                <i className="pi pi-box tw:text-[#9C7B11] tw:text-[20px]"></i>
                            </div>

                            <div>
                                <h3 className="tw:text-[#0D4037] tw:font-semibold tw:tracking-[2px] tw:uppercase tw:text-[14px] tw:sm:text-[15px] tw:mb-1">
                                    Plastic-Free Shipping
                                </h3>

                                <p className="tw:text-[#5C6763] tw:text-[14px] tw:sm:text-[15px] tw:md:text-[16px] tw:leading-relaxed tw:max-w-130">
                                    Our packaging is fully compostable, designed to return to the earth without a trace.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="tw:w-full tw:flex tw:flex-col tw:sm:flex-row tw:justify-center tw:gap-5">

                    <img
                        src={assets.About6}
                        alt="Sustainable Farming"
                        className="tw:w-full tw:sm:w-[48%] tw:h-65 tw:sm:h-80 tw:md:h-90 tw:object-cover tw:rounded-xl tw:shadow-lg"
                    />

                    <img
                        src={assets.About7}
                        alt="Minimal Design"
                        className="tw:w-full tw:sm:w-[48%] tw:h-65 tw:sm:h-80 tw:md:h-90 tw:object-cover tw:rounded-xl tw:shadow-lg"
                    />
                </div>
            </div>
        </div>
    )
}

export default Sustainable