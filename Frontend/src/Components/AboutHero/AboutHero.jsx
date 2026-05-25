import assets from '../../assets/assets';
import { Button } from 'primereact/button';

const AboutHero = () => {
    return (
        <section className="tw:relative tw:w-full tw:min-h-screen tw:h-auto tw:overflow-hidden">
            <img
                src={assets.About1}
                alt="Luxury cookware"
                className="tw:w-full tw:h-full tw:object-cover tw:absolute tw:inset-0"
            />

            <div className="tw:absolute tw:inset-0 tw:bg-black/35"></div>

            <div className="tw:relative tw:z-10 tw:flex tw:items-center tw:min-h-screen tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-24 tw:sm:py-28 tw:md:py-32">
                <div className="tw:w-full tw:max-w-full tw:sm:max-w-150 tw:md:max-w-175 tw:lg:max-w-130">
                    <p className="tw:text-secondary tw:uppercase tw:tracking-[2px] tw:sm:tracking-[3px] tw:text-[12px] tw:sm:text-[13px] tw:md:text-[14px] tw:lg:text-[16px] tw:mb-4 tw:font-montserrat">
                        ESTABLISHED 2024
                    </p>

                    <h1 className="tw:text-white tw:font-playfair tw:leading-tight tw:font-medium tw:mb-4 tw:text-[34px] tw:sm:text-[42px] tw:md:text-[54px] tw:lg:text-[64px] tw:xl:text-[72px]">
                        The Art of the Precision Kitchen
                    </h1>

                    <p className="tw:text-gray-200 tw:text-[15px] tw:sm:text-[17px] tw:md:text-[18px] tw:lg:text-[20px] tw:leading-relaxed tw:mb-8 tw:max-w-full tw:lg:max-w-125">
                        Culina Smart merges traditional craftsmanship with digital intelligence to redefine the modern culinary experience.
                    </p>

                    <div className="tw:flex tw:flex-col tw:sm:flex-col tw:md:flex-row tw:gap-4">
                        <Button
                            className="tw:bg-[#735C00]! tw:text-white tw:px-8! tw:lg:px-10! tw:py-3! tw:lg:py-4! tw:rounded-md tw:focus:shadow-none! tw:font-montserrat! tw:border-b! tw:border-b-secondary! tw:text-sm tw:md:text-base tw:w-full tw:md:w-auto"
                            pt={{
                                root: {
                                    style: {
                                        border: 'none'
                                    }
                                }
                            }}
                        >
                            DISCOVER OUR PROCESS
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutHero;