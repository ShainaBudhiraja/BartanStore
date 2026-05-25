import assets from '../../assets/assets'

const products = [
    {
        id: 1,
        title: "Copper Saucepan",
        subtitle: "Heritage V Series",
        price: "₹349.00",
        tag: "SMART SYNC",
        image: assets.Product1,
        bg: "tw:bg-[#E5DED2]",
    },
    {
        id: 2,
        title: "Marble Mortar",
        subtitle: "Carrara Collection",
        price: "₹185.00",
        image: assets.Product2,
        bg: "tw:bg-[#E9DDD1]",
    },
    {
        id: 3,
        title: "Precision Knife",
        subtitle: "Damascus Carbon",
        price: "₹420.00",
        tag: "NEW ARRIVAL",
        image: assets.Product3,
        bg: "tw:bg-[#4A4A4A]",
    },
    {
        id: 4,
        title: "Dutch Oven",
        subtitle: "Cast Iron Pro",
        price: "₹295.00",
        image: assets.Product4,
        bg: "tw:bg-[#557873]",
    },
];

const Curated = () => {
    return (
        <section className="tw:bg-[#F3F1C8] tw:px-4 tw:sm:px-5 tw:md:px-8 tw:lg:px-16 tw:xl:px-20 tw:2xl:px-24 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-16 tw:overflow-hidden">
            <div className="tw:flex tw:flex-col tw:sm:flex-col tw:md:flex-row tw:justify-between tw:md:items-center tw:items-start tw:gap-5 tw:md:gap-8 tw:mb-8 tw:md:mb-10">
                <div className="tw:w-full tw:md:max-w-[70%]">
                    <p className="tw:text-secondary tw:uppercase tw:text-[12px] tw:sm:text-[14px] tw:md:text-[16px] tw:lg:text-[18px] tw:xl:text-[20px] tw:tracking-[2px] tw:sm:tracking-[3px] tw:md:tracking-[4px] tw:mb-2">
                        Curated Selection
                    </p>

                    <h2 className="tw:text-primary tw:font-medium tw:font-playfair tw:leading-tight tw:text-[26px] tw:sm:text-[30px] tw:md:text-[34px] tw:lg:text-[42px] tw:xl:text-[48px] tw:2xl:text-[56px]">
                        Masterpiece Instruments
                    </h2>
                </div>

                <a href="/" className="tw:text-primary tw:underline tw:text-[14px] tw:sm:text-[15px] tw:md:text-[16px] tw:lg:text-[17px] tw:w-full tw:md:w-auto tw:text-left tw:md:text-right tw:flex tw:items-center tw:justify-start tw:md:justify-end tw:shrink-0">
                    Browse All Products
                </a>
            </div>

            <div className="tw:w-full">
                <div className="tw:flex tw:flex-col tw:sm:flex-col tw:md:flex-row tw:flex-wrap tw:gap-6 tw:sm:gap-6 tw:md:gap-5 tw:lg:gap-6 tw:w-full">
                    {products.map((item) => (
                        <div key={item.id} className="tw:w-full tw:sm:w-full tw:md:w-[48%] tw:lg:w-[31.5%] tw:xl:w-[23%] tw:shrink-0">
                            <div className="tw:relative tw:rounded-xl tw:overflow-hidden">
                                {item.tag && (
                                    <div className="tw:absolute tw:top-3 tw:left-3 tw:sm:top-4 tw:sm:left-4 tw:z-10 tw:bg-secondary tw:px-3 tw:py-1.5 tw:sm:px-4 tw:sm:py-2 tw:rounded-sm">
                                        <span className="tw:text-primary tw:text-[11px] tw:sm:text-[12px] tw:md:text-[13px] tw:tracking-wide">
                                            {item.tag}
                                        </span>
                                    </div>
                                )}

                                <div className={`${item.bg} tw:w-full tw:h-65 tw:sm:h-80 tw:md:h-85 tw:lg:h-90 tw:xl:h-100 tw:flex tw:items-center tw:justify-center tw:rounded-xl tw:overflow-hidden`}>
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="tw:w-full tw:h-full tw:object-cover tw:rounded-xl"
                                    />
                                </div>
                            </div>

                            <div className="tw:pt-4 tw:sm:pt-5">
                                <h3 className="tw:text-primary tw:font-medium tw:font-playfair tw:leading-snug tw:text-[20px] tw:sm:text-[22px] tw:md:text-[20px] tw:lg:text-[22px] tw:xl:text-[24px]">
                                    {item.title}
                                </h3>

                                <p className="tw:text-fifth tw:font-montserrat tw:text-[15px] tw:sm:text-[16px] tw:md:text-[17px] tw:lg:text-[18px] tw:xl:text-[20px] tw:mt-1">
                                    {item.subtitle}
                                </p>

                                <p className="tw:text-secondary tw:text-[16px] tw:sm:text-[18px] tw:md:text-[19px] tw:lg:text-[20px] tw:mt-3">
                                    {item.price}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Curated;