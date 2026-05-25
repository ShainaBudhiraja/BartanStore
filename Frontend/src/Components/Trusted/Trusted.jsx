import { Card } from "primereact/card";

const brands = [
    "MAISON",
    "GASTRON",
    "ELITE",
    "CUISINE",
    "NOBEL",
    "PURE",
];

const Trusted = () => {
    return (
        <div className="tw:bg-[#F8F5EE] tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:xl:px-20 tw:2xl:px-24 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-16 tw:overflow-hidden">
            <div className="tw:max-w-full tw:2xl:max-w-350 tw:mx-auto tw:grid tw:grid-cols-1 tw:lg:grid-cols-2 tw:gap-8 tw:sm:gap-10 tw:lg:gap-14 tw:items-center">
                <div className="tw:w-full">
                    <h3 className="tw:text-[#3E6B61] tw:font-medium tw:text-[20px] tw:sm:text-[24px] tw:md:text-[28px] tw:lg:text-[32px] tw:mb-6 tw:sm:mb-8 tw:font-playfair">
                        Trusted by Culinary Visionaries
                    </h3>

                    <div className="tw:flex tw:items-start tw:gap-4 tw:sm:gap-5">
                        <div className="tw:w-0.5 tw:bg-[#D8B15A] tw:min-h-27.5 tw:sm:min-h-32.5 tw:shrink-0"></div>

                        <div>
                            <p className="tw:text-[#3E6B61] tw:italic tw:leading-relaxed tw:max-w-full tw:lg:max-w-130 tw:text-[16px] tw:sm:text-[17px] tw:md:text-[18px] tw:lg:text-[20px]">
                                “Culina Smart doesn't just make tools; they create companions for the kitchen. The weight and balance are impeccable.”
                            </p>

                            <p className="tw:mt-6 tw:sm:mt-8 tw:text-[#8AA39B] tw:tracking-[2px] tw:sm:tracking-[3px] tw:text-[12px] tw:sm:text-[13px] tw:md:text-[14px] tw:lg:text-[15px] tw:uppercase tw:leading-relaxed">
                                — Marcus Aurel, Michelin Star Chef
                            </p>
                        </div>
                    </div>
                </div>

                <div className="tw:grid tw:grid-cols-2 tw:sm:grid-cols-3 tw:gap-4 tw:sm:gap-5 tw:max-w-130 tw:ml-auto">
                    {brands.map((brand, index) => (
                        <Card
                            key={index}
                            className="tw:bg-white! tw:shadow-none! tw:border-0! tw:rounded-none! tw:w-full"
                        >
                            <div className="tw:flex tw:items-center tw:justify-center tw:h-17.5 tw:sm:h-20 tw:px-4">
                                <h2 className="tw:text-[#5F8A7D] tw:font-semibold tw:text-[15px] tw:sm:text-[17px] tw:tracking-wide tw:text-center">
                                    {brand}
                                </h2>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Trusted;