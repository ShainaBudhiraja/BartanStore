import { Button } from 'primereact/button'
import { Ripple } from 'primereact/ripple'

const HomeFooter = () => {
    return (
        <>
            <div className="tw:flex tw:flex-col tw:md:flex-row tw:py-10 tw:sm:py-12 tw:md:py-16 tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:bg-primary tw:gap-8 tw:sm:gap-10 tw:lg:gap-14 tw:border-t tw:border-b tw:border-b-[#195e53] tw:justify-between tw:md:items-start tw:overflow-hidden">
                <div className='tw:flex tw:flex-col tw:gap-4 tw:w-full tw:md:max-w-[32%] tw:lg:max-w-[20%]'>
                    <p className='tw:font-playfair tw:font-bold tw:text-[22px] tw:sm:text-[24px] tw:md:text-[26px] tw:lg:text-[28px] tw:leading-tight tw:text-white'>
                        CULINA SMART
                    </p>

                    <p className='tw:font-montserrat tw:font-normal tw:text-[14px] tw:sm:text-[15px] tw:md:text-[16px] tw:leading-relaxed tw:text-white tw:max-w-full'>
                        Defining the future of culinary excellence through precision engineering.
                    </p>
                </div>

                <div className='tw:flex tw:flex-col tw:gap-4 tw:w-full tw:md:w-auto'>
                    <p className='tw:font-montserrat tw:font-bold tw:text-[13px] tw:sm:text-[14px] tw:lg:text-[16px] tw:leading-4 tw:tracking-[1px] tw:text-secondary uppercase'>
                        Company
                    </p>

                    <ul className='tw:flex tw:flex-col tw:gap-3 tw:sm:gap-4'>
                        <li className='tw:font-montserrat tw:text-[14px] tw:sm:text-[15px] tw:lg:text-[17px] tw:leading-5 tw:text-white'>
                            Journal
                        </li>

                        <li className='tw:font-montserrat tw:text-[14px] tw:sm:text-[15px] tw:lg:text-[17px] tw:leading-5 tw:text-white'>
                            Craftsmanship
                        </li>

                        <li className='tw:font-montserrat tw:text-[14px] tw:sm:text-[15px] tw:lg:text-[17px] tw:leading-5 tw:text-white'>
                            Sustainability
                        </li>
                    </ul>
                </div>

                <div className='tw:flex tw:flex-col tw:gap-4 tw:w-full tw:md:w-auto'>
                    <p className='tw:font-montserrat tw:font-bold tw:text-[13px] tw:sm:text-[14px] tw:lg:text-[16px] tw:leading-4 tw:tracking-[1px] tw:text-secondary uppercase'>
                        Service
                    </p>

                    <ul className='tw:flex tw:flex-col tw:gap-3 tw:sm:gap-4'>
                        <li className='tw:font-montserrat tw:text-[14px] tw:sm:text-[15px] tw:lg:text-[17px] tw:leading-5 tw:text-white'>
                            Service
                        </li>

                        <li className='tw:font-montserrat tw:text-[14px] tw:sm:text-[15px] tw:lg:text-[17px] tw:leading-5 tw:text-white'>
                            Private Concierge
                        </li>

                        <li className='tw:font-montserrat tw:text-[14px] tw:sm:text-[15px] tw:lg:text-[17px] tw:leading-5 tw:text-white'>
                            Shipping
                        </li>
                    </ul>
                </div>

                <div className='tw:flex tw:flex-col tw:gap-4 tw:w-full tw:md:w-auto'>
                    <p className='tw:font-montserrat tw:font-bold tw:text-[13px] tw:sm:text-[14px] tw:lg:text-[16px] tw:leading-4 tw:tracking-[1px] tw:text-secondary uppercase'>
                        Connect
                    </p>

                    <div className='tw:flex tw:gap-4'>
                        <Button className='tw:rounded-full! tw:w-11! tw:h-11! tw:sm:w-12! tw:sm:h-12! tw:p-0! tw:bg-white! tw:border-[#e2e8f0]! tw:focus:shadow-none! tw:flex tw:items-center tw:justify-center'>
                            <i className='pi pi-globe tw:text-[#00609f] tw:text-[16px] tw:sm:text-[18px]'></i>

                            <Ripple
                                pt={{
                                    root: { style: { background: 'rgba(0, 96, 159, 0.9)' } }
                                }}
                            />
                        </Button>

                        <Button className='tw:rounded-full! tw:w-11! tw:h-11! tw:sm:w-12! tw:sm:h-12! tw:p-0! tw:bg-white! tw:border-[#e2e8f0]! tw:focus:shadow-none! tw:flex tw:items-center tw:justify-center'>
                            <i className='pi pi-share-alt tw:text-[#00609f] tw:text-[16px] tw:sm:text-[18px]'></i>

                            <Ripple
                                pt={{
                                    root: { style: { background: 'rgba(0, 96, 159, 0.9)' } }
                                }}
                            />
                        </Button>
                    </div>
                </div>
            </div>

            <p className="tw:font-montserrat tw:bg-primary tw:font-normal tw:leading-relaxed tw:text-white tw:text-[13px] tw:sm:text-[14px] tw:text-center tw:px-4 tw:py-5 tw:sm:py-6">
                © 2024 CULINA SMART. PRECISION IN EVERY POCKET.
            </p>
        </>
    )
}

export default HomeFooter;