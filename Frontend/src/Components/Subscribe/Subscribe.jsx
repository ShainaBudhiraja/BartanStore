import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";

const Subscribe = () => {
    return (
        <div className="tw:bg-[#F4F2C9] tw:py-10 tw:sm:py-12 tw:md:py-16 tw:lg:py-20 tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:overflow-hidden">
            <div className="tw:max-w-full tw:md:max-w-3xl tw:lg:max-w-4xl tw:mx-auto tw:text-center">
                <div className="tw:flex tw:justify-center tw:mb-4 tw:sm:mb-5">
                    <i className="pi pi-envelope tw:text-[#dbb022] tw:text-[24px] tw:sm:text-[28px] tw:md:text-[32px]"></i>
                </div>

                <h2 className="tw:text-primary tw:text-[26px] tw:sm:text-[30px] tw:md:text-[36px] tw:lg:text-[44px] tw:font-medium tw:font-playfair tw:leading-tight tw:mb-4">
                    Join the Inner Circle
                </h2>

                <p className="tw:text-fifth tw:text-[15px] tw:sm:text-[16px] tw:md:text-[17px] tw:lg:text-[18px] tw:leading-relaxed tw:max-w-full tw:sm:max-w-150 tw:md:max-w-2xl tw:mx-auto tw:mb-8 tw:sm:mb-10 tw:md:mb-12">
                    Receive exclusive access to new launches, curated recipes, and smart cooking insights.
                </p>

                <div className="tw:flex tw:flex-col tw:sm:flex-col tw:md:flex-row tw:items-center tw:justify-center tw:gap-5 tw:sm:gap-6">
                    <div className="tw:w-full tw:md:w-105">
                        <InputText
                            placeholder="YOUR EMAIL ADDRESS"
                            className="tw:w-full tw:bg-transparent! tw:border-0! tw:border-b! tw:border-[#C8CF9B]! tw:rounded-none tw:shadow-none! tw:px-0! tw:pb-3! tw:text-[#9FA88B]! tw:text-[14px] tw:sm:text-[16px] tw:md:text-[18px] placeholder:tw:text-[#A8B28F]! tw:focus:shadow-none!"
                        />
                    </div>

                    <Button
                        label="SUBSCRIBE"
                        className="tw:bg-[#004D43]! tw:border-none! tw:px-8! tw:sm:px-9! tw:lg:px-10! tw:py-3! tw:lg:py-4! tw:rounded-none tw:text-white tw:text-[14px] tw:sm:text-[15px] tw:md:text-[16px] tw:font-medium hover:tw:bg-[#003830]! tw:focus:shadow-none! tw:w-full tw:md:w-auto"
                    />
                </div>
            </div>
        </div>
    );
};

export default Subscribe;