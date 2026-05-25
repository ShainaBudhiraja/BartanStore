import assets from "../../assets/assets"

const Mission = () => {
    return (
        <div className="tw:bg-[#F8F5EE] tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-16 tw:overflow-hidden">
            <div className="tw:flex tw:flex-col tw:sm:flex-col tw:lg:flex-row tw:gap-10 tw:lg:gap-14 tw:items-center tw:justify-between">
                <div className="tw:flex tw:gap-4 tw:sm:gap-5 tw:w-full tw:lg:max-w-[55%]">
                    <div className="tw:w-0.75 tw:bg-[#735C00] tw:min-h-45 tw:sm:min-h-55 tw:shrink-0"></div>

                    <div className="tw:w-full">
                        <h1 className="tw:font-playfair tw:text-[#1A1C1C] tw:leading-tight tw:text-[30px] tw:sm:text-[36px] tw:md:text-[42px] tw:lg:text-[48px]">
                            Our Mission
                        </h1>

                        <p className="tw:text-[#3E6B61] tw:mt-5 tw:text-[15px] tw:sm:text-[16px] tw:md:text-[17px] tw:lg:text-[18px] tw:font-montserrat tw:leading-relaxed tw:max-w-full tw:lg:max-w-155">
                            We believe that precision is the foundation of excellence. Our goal is to empower home chefs with tools that respond to their intuition while providing the accuracy of a professional laboratory.
                        </p>

                        <p className="tw:text-[#3E6B61] tw:mt-4 tw:text-[15px] tw:sm:text-[16px] tw:md:text-[17px] tw:lg:text-[18px] tw:font-montserrat tw:leading-relaxed tw:max-w-full tw:lg:max-w-155">
                            At Culina Smart, we don't just sell cookware; we provide the bridge between inspiration and perfectly executed flavor profiles through smart thermal technology and ergonomic design.
                        </p>
                    </div>
                </div>

                <div className="tw:w-full tw:sm:w-[90%] tw:md:w-[80%] tw:lg:w-[42%] tw:flex tw:justify-center">
                    <img
                        src={assets.About2}
                        alt="Cooking"
                        className="tw:w-full tw:h-70 tw:sm:h-90 tw:md:h-105 tw:lg:h-125 tw:object-cover tw:rounded-xl"
                    />
                </div>
            </div>
        </div>
    )
}

export default Mission