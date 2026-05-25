import assets from '../../assets/assets'

const products = [
    {
        id: 1,
        title: "CulinaScale Pro",
        price: "₹159.00",
        image: assets.Details10,
        bg: "tw:bg-[#E5DED2]",
    },
    {
        id: 2,
        title: "Heritage Copper Pan",
        price: "₹220.00",
        image: assets.Details11,
        bg: "tw:bg-[#E9DDD1]",
    },
    {
        id: 3,
        title: "Monolith Knife Trio",
        price: "₹540.00",
        image: assets.Details12,
        bg: "tw:bg-[#4A4A4A]",
    },
    {
        id: 4,
        title: "CulinaFlow Circulator",
        price: "₹315.00",
        image: assets.Details13,
        bg: "tw:bg-[#557873]",
    },
];

const ProductComplements = () => {
    return (
        <section className="tw:bg-teritary tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-16 tw:overflow-hidden">

            <div className="tw:max-w-full tw:2xl:max-w-350 tw:mx-auto">

                {/* HEADING */}
                <div className="tw:flex tw:flex-col tw:sm:flex-row tw:justify-between tw:items-start tw:sm:items-center tw:gap-4 tw:mb-8 tw:sm:mb-10">

                    <h2 className="tw:text-primary tw:font-playfair tw:font-medium tw:leading-tight tw:text-[34px] tw:sm:text-[42px] tw:md:text-[52px] tw:lg:text-[62px] tw:max-w-full tw:lg:max-w-175">
                        Complements the Collection
                    </h2>
                </div>

                {/* PRODUCT GRID */}
                <div className="tw:grid tw:grid-cols-1 tw:sm:grid-cols-2 tw:lg:grid-cols-4 tw:gap-6 tw:lg:gap-7">

                    {products.map((item) => (
                        <div
                            key={item.id}
                            className="tw:flex tw:flex-col tw:w-full"
                        >

                            {/* IMAGE */}
                            <div className="tw:relative tw:overflow-hidden tw:group">

                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="tw:w-full tw:h-70 tw:sm:h-80 tw:md:h-90 tw:lg:h-97.5 tw:object-cover tw:transition tw:duration-700 group-hover:tw:scale-105"
                                />
                            </div>

                            {/* CONTENT */}
                            <div className="tw:pt-5">

                                <h3 className="tw:text-primary tw:font-playfair tw:font-medium tw:leading-snug tw:mb-3 tw:text-[26px] tw:sm:text-[30px] tw:md:text-[34px]">
                                    {item.title}
                                </h3>

                                <p className="tw:text-secondary tw:font-medium tw:text-[20px] tw:sm:text-[22px] tw:md:text-[24px]">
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

export default ProductComplements;