import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";

const JoinCircle = () => {
    return (
        <section className="tw:bg-[#003D36] tw:relative tw:overflow-hidden">

            <div className="tw:absolute tw:inset-0 tw:bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.18),transparent_45%)]"></div>

            <div className="tw:absolute tw:top-10 tw:right-16 tw:w-12 tw:h-12 tw:bg-[#D6B25E]/20 tw:rounded-full tw:blur-sm"></div>
            <div className="tw:absolute tw:top-28 tw:right-40 tw:w-16 tw:h-16 tw:bg-[#D6B25E]/15 tw:rounded-full tw:blur-md"></div>
            <div className="tw:absolute tw:bottom-12 tw:right-28 tw:w-14 tw:h-14 tw:bg-[#D6B25E]/20 tw:rounded-full tw:blur-sm"></div>
            <div className="tw:absolute tw:bottom-20 tw:right-60 tw:w-10 tw:h-10 tw:bg-[#D6B25E]/15 tw:rounded-full tw:blur-sm"></div>

            <div className="tw:relative tw:z-10 tw:max-w-full tw:2xl:max-w-350 tw:mx-auto tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-12 tw:sm:py-14 tw:md:py-16 tw:lg:py-20">

                <div className="tw:text-center tw:max-w-205 tw:mx-auto">

                    <h1 className="tw:font-playfair tw:text-[#E7C96D] tw:leading-tight tw:text-[34px] tw:sm:text-[44px] tw:md:text-[56px] tw:lg:text-[68px] tw:mb-4">
                        Join the Culina Circle
                    </h1>

                    <p className="tw:text-[#D2D9D5] tw:text-[15px] tw:sm:text-[16px] tw:md:text-[18px] tw:leading-relaxed tw:max-w-180 tw:mx-auto tw:mb-8 tw:sm:mb-10">
                        Be the first to receive exclusive recipes from Michelin-starred partners and invitations to our masterclasses in precision cooking.
                    </p>

                    <div className="tw:flex tw:flex-col tw:sm:flex-col tw:md:flex-row tw:items-center tw:justify-center tw:gap-4 tw:max-w-180 tw:mx-auto">

                        <div className="tw:w-full tw:md:w-105">
                            <InputText
                                placeholder="ENTER YOUR EMAIL"
                                className="tw:w-full tw:bg-transparent! tw:border! tw:border-[#295D57]! tw:rounded-none! tw:shadow-none! tw:px-5! tw:py-4! tw:text-[#D6DDD9]! tw:text-[14px] tw:sm:text-[15px] tw:tracking-[2px] placeholder:tw:text-[#7D9792]! tw:focus:shadow-none!"
                            />
                        </div>

                        <Button
                            label="JOIN US"
                            className="tw:bg-[#E7C96D]! tw:border-none! tw:text-[#003D36]! tw:px-10! tw:lg:px-12! tw:py-4! tw:rounded-none! tw:font-medium! tw:tracking-[2px] tw:text-[13px] tw:sm:text-[14px] hover:tw:bg-[#d8bb63]! tw:transition tw:focus:shadow-none! tw:w-full tw:md:w-auto"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JoinCircle;