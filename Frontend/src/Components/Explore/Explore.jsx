import assets from "../../assets/assets";
import { Button } from 'primereact/button'

const categories = [
    {
        id: 1,
        title: "Cookware",
        image: assets.Explore1,
    },
    {
        id: 2,
        title: "Dinner Sets",
        image: assets.Explore2,
    },
    {
        id: 3,
        title: "Smart Appliances",
        image: assets.Explore3,
    },
];

const Explore = () => {
    return (
        <section className="tw:w-full tw:bg-primary tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-20 tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:xl:px-20 tw:2xl:px-24 tw:overflow-hidden">
            <div className="tw:text-center tw:mb-10 tw:sm:mb-12 tw:md:mb-14">
                <h2 className="tw:text-white tw:font-medium tw:font-playfair tw:leading-tight tw:text-[26px] tw:sm:text-[30px] tw:md:text-[34px] tw:lg:text-[42px] tw:xl:text-[48px]">
                    Explore Our World
                </h2>

                <p className="tw:text-[#B7CBC5] tw:text-[14px] tw:sm:text-[16px] tw:md:text-[17px] tw:lg:text-[18px] tw:max-w-full tw:sm:max-w-150 tw:md:max-w-175 tw:lg:max-w-190 tw:mx-auto tw:mt-3 tw:sm:mt-4 tw:leading-relaxed">
                    Discover specialized equipment tailored for every culinary discipline.
                </p>
            </div>

            <div className="tw:grid tw:grid-cols-1 tw:sm:grid-cols-1 tw:md:grid-cols-2 tw:lg:grid-cols-3 tw:gap-5 tw:sm:gap-6 tw:lg:gap-7">
                {categories.map((item) => (
                    <div key={item.id} className="tw:relative tw:h-80 tw:sm:h-100 tw:md:h-107.5 tw:lg:h-125 tw:overflow-hidden tw:rounded-xs tw:group tw:w-full">
                        <img
                            src={item.image}
                            alt={item.title}
                            className="tw:w-full tw:h-full tw:object-cover group-hover:tw:scale-105 tw:transition tw:duration-700"
                        />

                        <div className="tw:absolute tw:inset-0 tw:bg-linear-to-t tw:from-[#003E33]/95 tw:via-[#003E33]/35 tw:to-black/25"></div>

                        <div className="tw:absolute tw:bottom-5 tw:left-5 tw:sm:bottom-7 tw:sm:left-7 tw:z-10 tw:w-[85%] tw:sm:w-auto">
                            <h3 className="tw:text-white tw:font-medium tw:font-playfair tw:leading-snug tw:text-[22px] tw:sm:text-[26px] tw:md:text-[28px] tw:lg:text-[30px] tw:mb-4 tw:sm:mb-5">
                                {item.title}
                            </h3>

                            <Button className="tw:flex tw:items-center tw:justify-center tw:md:justify-start tw:gap-2 tw:w-full tw:md:w-auto tw:text-secondary! tw:bg-transparent! tw:border-none! tw:shadow-none! tw:px-0! tw:text-[15px] tw:sm:text-[16px] tw:md:text-[17px] tw:lg:text-[18px] tw:font-montserrat">
                                View Category
                                <i className="pi pi-arrow-right tw:text-[12px] tw:sm:text-[13px] tw:md:text-[14px]"></i>
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Explore;