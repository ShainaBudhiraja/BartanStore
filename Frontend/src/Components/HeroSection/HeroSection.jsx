import assets from '../../assets/assets';
import { Button } from 'primereact/button';
import {useNavigate} from 'react-router-dom'

const HeroSection = () => {

    const navigate=useNavigate();
    return (
        <section className="tw:relative tw:w-full tw:min-h-screen tw:overflow-hidden">
            <img src={assets.HomeP} alt="Luxury cookware" className="tw:w-full tw:h-full tw:absolute tw:inset-0 tw:object-cover"
            />
            <div className="tw:absolute tw:inset-0 tw:bg-primary/70"></div>
            <div className="tw:absolute tw:inset-0 tw:bg-linear-to-r tw:from-black/70 tw:via-black/40 tw:to-transparent"></div>
            <div className="tw:relative tw:z-10 tw:flex tw:items-center tw:min-h-screen tw:px-5 tw:sm:px-8 tw:md:px-10 tw:lg:px-16 tw:xl:px-20 tw:2xl:zpx-28 tw:py-16 tw:sm:py-20 tw:md:py-24">
                <div className=" tw:w-full tw:max-w-full tw:sm:max-w-[90%] tw:md:max-w-150 tw:lg:max-w-175 tw:xl:max-w-190">
                    <p className=" tw:text-secondary tw:uppercase tw:tracking-[2px] tw:sm:tracking-[3px] tw:text-[11px] tw:sm:text-[12px] tw:md:text-[13px] tw:lg:text-sm tw:mb-3 tw:md:mb-4">
                        Crafting Excellence
                    </p>

                    <h1 className=" tw:text-white tw:font-playfair tw:leading-tight tw:text-[38px] tw:sm:text-[44px] tw:md:text-[48px] tw:lg:text-[60px] tw:xl:text-[72px] tw:mb-4 tw:md:mb-5">
                        The Art of Smart Precision.
                    </h1>
                    <p className="tw:text-gray-200 tw:text-[15px] tw:sm:text-[16px] tw:md:text-[17px] tw:lg:text-lg tw:leading-7 tw:md:leading-8 tw:max-w-full tw:md:max-w-[85%] tw:mb-6 tw:md:mb-8">
                        Elevate your culinary journey with instruments designed at the
                        intersection of traditional craftsmanship and intelligent technology.
                    </p>
                    <div className=" tw:flex tw:flex-col tw:md:flex-row tw:items-start tw:gap-4">
                        <Button className="tw:bg-[#D4A017]! tw:text-black! tw:px-8! tw:lg:px-10! tw:py-3! tw:lg:py-4! tw:rounded-md tw:font-semibold! tw:text-sm tw:md:text-base tw:focus:shadow-none! tw:border-none! tw:w-full tw:md:w-auto" onClick={()=>navigate('/shop')}>
                            Shop Now
                        </Button>
                        <Button className="tw:border! tw:border-white! tw:text-white tw:px-8! tw:lg:px-10! tw:py-3! tw:lg:py-4! tw:rounded-md tw:font-semibold! tw:text-sm tw:md:text-base tw:focus:shadow-none! tw:bg-transparent! tw:w-full tw:md:w-auto">
                            View Collection
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;