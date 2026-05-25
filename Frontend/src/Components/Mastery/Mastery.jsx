import assets from "../../assets/assets";

const Mastery = () => {
    return (
        <section className="tw:bg-[#F8F5EE] tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-16 tw:overflow-hidden">

            <div className="tw:max-w-full tw:2xl:max-w-350 tw:mx-auto">

                <div className="tw:text-center tw:mb-10 tw:sm:mb-12">
                    <h1 className="tw:font-playfair tw:text-[#0D4037] tw:leading-tight tw:text-[34px] tw:sm:text-[42px] tw:md:text-[52px] tw:lg:text-[62px] tw:mb-3">
                        Mastery in Every Detail
                    </h1>

                    <p className="tw:text-[#5A6661] tw:text-[14px] tw:sm:text-[15px] tw:md:text-[16px] tw:leading-relaxed tw:max-w-155 tw:mx-auto">
                        From hand-finished surfaces to proprietary sensor integration, Culina Smart is built by artisans, for artisans.
                    </p>
                </div>

                <div className="tw:grid tw:grid-cols-1 tw:lg:grid-cols-2 tw:gap-5">

                    <div className="tw:w-full">
                        <img
                            src={assets.About3}
                            alt="Cooking Pot"
                            className="tw:w-full tw:h-100 tw:sm:h-125 tw:md:h-155 tw:lg:h-157.5 tw:object-cover tw:rounded-lg tw:shadow-lg"
                        />
                    </div>

                    <div className="tw:flex tw:flex-col tw:gap-5">

                        <div className="tw:relative">
                            <img
                                src={assets.About4}
                                alt="Integrated Intelligence"
                                className="tw:w-full tw:h-60 tw:sm:h-70 tw:md:h-80 tw:object-cover tw:rounded-lg tw:shadow-lg"
                            />

                            <div className="tw:absolute tw:top-1/2 tw:left-1/2 tw:-translate-x-1/2 tw:-translate-y-1/2">
                                <div className="tw:bg-[#EAE7DE] tw:px-5 tw:sm:px-6 tw:py-3 tw:rounded-md tw:shadow-md">
                                    <p className="tw:text-[#0D4037] tw:text-[11px] tw:sm:text-[12px] tw:tracking-[2px] tw:uppercase tw:font-semibold tw:text-center">
                                        Integrated Intelligence
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="tw:grid tw:grid-cols-1 tw:sm:grid-cols-2 tw:gap-5">

                            <div>
                                <img
                                    src={assets.About5}
                                    alt="Craft Design"
                                    className="tw:w-full tw:h-60 tw:sm:h-65 tw:md:h-72.5 tw:object-cover tw:rounded-lg tw:shadow-lg"
                                />
                            </div>

                            <div className="tw:bg-[#003D36] tw:rounded-lg tw:flex tw:flex-col tw:items-center tw:justify-center tw:text-center tw:px-6 tw:py-10 tw:min-h-60 tw:sm:min-h-65 tw:md:min-h-65 tw:shadow-lg">
                                <i className="pi pi-star-fill tw:text-[#D6B25E] tw:text-[22px] tw:mb-5"></i>

                                <h2 className="tw:text-white tw:font-playfair tw:leading-tight tw:text-[28px] tw:sm:text-[32px] tw:mb-4">
                                    Legacy
                                    <br />
                                    Quality
                                </h2>

                                <p className="tw:text-[#C9D1CD] tw:text-[14px] tw:sm:text-[15px] tw:leading-relaxed tw:max-w-60">
                                    Built to be passed down through generations of family cooking.
                                </p>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Mastery;