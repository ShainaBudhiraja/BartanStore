import assets from '../../assets/assets';
import { Button } from 'primereact/button';

const CategoryHero = () => {
    return (
        <section className="tw:relative tw:w-full tw:min-h-screen tw:h-auto tw:overflow-hidden tw:mb-6">

            <img
                src={assets.CategoryH}
                alt="Luxury cookware"
                className="tw:absolute tw:inset-0 tw:w-full tw:h-full tw:object-cover"
            />

            <div className="tw:absolute tw:inset-0 tw:bg-primary/50"></div>

            <div className="tw:relative tw:z-10 tw:flex tw:items-center tw:min-h-screen tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-24 tw:sm:py-28 tw:md:py-32">

                <div className="tw:w-full tw:max-w-full tw:sm:max-w-155 tw:md:max-w-180 tw:lg:max-w-190">

                    <h1 className="tw:text-white tw:font-playfair tw:font-medium tw:leading-tight tw:mb-5 tw:text-[38px] tw:sm:text-[50px] tw:md:text-[64px] tw:lg:text-[78px] tw:xl:text-[92px]">
                        Precision in Every Motion
                    </h1>

                    <p className="tw:text-white tw:font-montserrat tw:leading-relaxed tw:mb-8 tw:max-w-full tw:lg:max-w-155 tw:text-[15px] tw:sm:text-[16px] tw:md:text-[18px] tw:lg:text-[20px]">
                        Elevate your culinary craft with smart tools designed for the modern master chef. Where heritage craftsmanship meets silicon-valley intelligence.
                    </p>

                    <div className="tw:flex tw:flex-col tw:sm:flex-col tw:md:flex-row tw:gap-4">
                        <Button
                            className="tw:bg-[#D4A017]! tw:text-[#745C00]! tw:px-8! tw:lg:px-10! tw:py-3! tw:lg:py-4! tw:rounded-md tw:font-semibold! tw:focus:shadow-none! tw:border-none! tw:text-sm tw:md:text-base tw:w-full tw:md:w-auto"
                        >
                            Explore the Collection
                        </Button>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default CategoryHero