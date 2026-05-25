import { Rating } from "primereact/rating";
import './Reviews.css';
import assets from '../../assets/assets';

const Reviews = () => {

    const value = 5;

    const reviews = [
        {
            id: 1,
            text: `"The accuracy is startling. In a high-pressure kitchen, having a device that responds in under a second is the difference between a good dish and a masterpiece."`,
            image: assets.Review1,
            name: "Chef Julian Vane",
            role: "Michelin"
        },
        {
            id: 2,
            text: `"CulinaProbe has finally brought industrial-grade precision to the home kitchen. The build quality alone is superior to anything else on the market."`,
            image: assets.Review2,
            name: "Chef Elena Rossi",
            role: "Executive Chef, L'Atelier"
        },
        {
            id: 3,
            text: `"The app integration is seamless. Being able to monitor multiple points of heat from my tablet while managing the service is a game changer."`,
            image: assets.Review3,
            name: "Chef Marcus Thorne",
            role: "Culinary Director, Vert"
        }
    ];

    return (
        <div className="tw:bg-teritary tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-16 tw:overflow-hidden">

            <div className="tw:max-w-full tw:2xl:max-w-350 tw:mx-auto">

                {/* HEADING */}
                <div className="tw:flex tw:flex-col tw:items-center tw:text-center tw:gap-4 tw:mb-10 tw:sm:mb-12">

                    <h2 className="tw:font-playfair tw:font-semibold tw:text-primary tw:leading-tight tw:max-w-full tw:lg:max-w-212.5 tw:text-[34px] tw:sm:text-[42px] tw:md:text-[52px] tw:lg:text-[64px]">
                        Master Chef Reviews
                    </h2>

                    <p className="tw:font-montserrat tw:font-normal tw:text-[#3D4946] tw:leading-relaxed tw:max-w-full tw:sm:max-w-162.5 tw:text-[15px] tw:sm:text-[16px] tw:md:text-[18px]">
                        Vetted by the world's most demanding culinary professionals.
                    </p>
                </div>

                {/* REVIEW CARDS */}
                <div className="tw:grid tw:grid-cols-1 tw:sm:grid-cols-2 tw:xl:grid-cols-3 tw:gap-6 tw:lg:gap-7">

                    {reviews.map((item) => (
                        <div
                            key={item.id}
                            className="tw:bg-white tw:w-full tw:flex tw:flex-col tw:justify-between tw:p-5 tw:sm:p-6 tw:min-h-90 tw:sm:min-h-97.5 tw:shadow-sm hover:tw:shadow-md tw:transition"
                        >

                            {/* TOP CONTENT */}
                            <div className="tw:flex tw:flex-col tw:gap-5">

                                <Rating
                                    value={value}
                                    readOnly
                                    cancel={false}
                                    pt={{
                                        onIcon: {
                                            style: {
                                                color: "#fc9d41"
                                            }
                                        }
                                    }}
                                />

                                <p className="tw:font-playfair tw:text-primary tw:leading-relaxed tw:text-[16px] tw:sm:text-[17px] tw:md:text-[18px]">
                                    {item.text}
                                </p>
                            </div>

                            {/* PROFILE */}
                            <div className="tw:flex tw:items-center tw:gap-4 tw:mt-8">

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="tw:w-14 tw:h-14 tw:sm:w-16 tw:sm:h-16 tw:rounded-full tw:object-cover"
                                />

                                <div>

                                    <p className="tw:font-playfair tw:font-semibold tw:text-primary tw:text-[15px] tw:sm:text-[16px]">
                                        {item.name}
                                    </p>

                                    <p className="tw:font-montserrat tw:font-normal tw:text-fifth tw:text-[12px] tw:sm:text-[13px] tw:leading-relaxed">
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Reviews;