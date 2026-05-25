import assets from "../../assets/assets";
import { Button } from 'primereact/button'

const Offer = () => {
    return (
        <section className="tw:bg-neutral tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-16 tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:overflow-hidden">
            <div className="tw:max-w-full tw:xl:max-w-287.5 tw:2xl:max-w-337.5 tw:mx-auto tw:bg-teritary tw:rounded-lg tw:px-5 tw:sm:px-8 tw:md:px-10 tw:lg:px-16 tw:py-8 tw:sm:py-10 tw:md:py-12 tw:lg:py-14 tw:shadow-md">
                <div className="tw:flex tw:flex-col tw:sm:flex-col tw:md:flex-row tw:items-center tw:justify-between tw:gap-8 tw:sm:gap-10 tw:lg:gap-12">
                    <div className="tw:w-full tw:md:max-w-[55%] tw:lg:max-w-[50%]">
                        <div className="tw:inline-block tw:bg-secondary tw:px-3 tw:py-2 tw:sm:px-4 tw:sm:py-2 tw:mb-5 tw:sm:mb-6">
                            <span className="tw:text-[#1A1C1C] tw:text-[12px] tw:sm:text-[13px] tw:md:text-[14px] tw:font-medium tw:uppercase">
                                Limited Time
                            </span>
                        </div>

                        <h2 className="tw:text-primary tw:font-playfair tw:font-medium tw:leading-tight tw:text-[26px] tw:sm:text-[30px] tw:md:text-[34px] tw:lg:text-[42px] tw:xl:text-[48px] tw:mb-4 tw:sm:mb-5">
                            The Solstice Collection Flash Sale
                        </h2>

                        <p className="tw:text-fifth tw:text-[15px] tw:sm:text-[16px] tw:md:text-[17px] tw:lg:text-[18px] tw:leading-relaxed tw:mb-6 tw:sm:mb-8 tw:max-w-full tw:lg:max-w-145">
                            Unlock up to 30% off on our limited edition brushed copper utensils and smart storage solutions.
                        </p>

                        <Button className="tw:bg-primary! tw:text-white tw:px-8! tw:sm:px-9! tw:lg:px-10! tw:py-3! tw:lg:py-4! tw:text-[14px] tw:sm:text-[15px] tw:md:text-[16px] tw:font-medium tw:rounded-sm hover:tw:bg-[#004437]! tw:transition tw:border-none! tw:focus:shadow-none! tw:w-full tw:md:w-auto">
                            Secure Access
                        </Button>
                    </div>

                    <div className="tw:w-full tw:sm:w-87.5 tw:md:w-[320px] tw:lg:w-95 tw:flex tw:justify-center tw:shrink-0">
                        <img
                            src={assets.Limited}
                            alt="Limited Offer"
                            className="tw:w-full tw:h-70 tw:sm:h-85 tw:md:h-90 tw:lg:h-105 tw:object-cover tw:rounded-xs"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Offer;