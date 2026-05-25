import { Card } from "primereact/card";
import { Checkbox } from "primereact/checkbox";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import assets from '../../assets/assets'
import { Rating } from "primereact/rating";
import { useState } from "react";

export default function ShopProduct() {

    const [value, setValue] = useState(null);
    const [wishlist, setWishlist] = useState([]);

    const sortOptions = [
        { label: "Popularity", value: "popularity" },
        { label: "Newest", value: "newest" },
        { label: "Price: Low to High", value: "low" },
        { label: "Price: High to Low", value: "high" },
    ];

    const [subject, setSubject] = useState([]);

    const Subjects = (e) => {
        let _subject = [...subject];

        if (e.checked)
            _subject.push(e.value);
        else
            _subject.splice(_subject.indexOf(e.value), 1);

        setSubject(_subject);
    }

    // WISHLIST TOGGLE
    const toggleWishlist = (id) => {
        if (wishlist.includes(id)) {
            setWishlist(wishlist.filter((item) => item !== id));
        } else {
            setWishlist([...wishlist, id]);
        }
    };

    const books = [
        {
            id: 1,
            badge: "BESTSELLER",
            title: "CulinaProbe Gen 2",
            author: "BLUETOOTH 5.0 | TITANIUM",
            price: "₹129.00",
            oldPrice: "₹140.00",
            image: assets.Shop1,
        },
        {
            id: 2,
            badge: "NEW",
            title: "AeroScale Pro",
            author: "GLASS & COPPER | 0.01G ACCURACY",
            price: "₹150.00",
            oldPrice: "",
            image: assets.Shop2,
        },
        {
            id: 3,
            badge: "",
            title: "ThermalSentry IR",
            author: "CONTACTLESS | DUAL-SENSOR",
            price: "₹120.99",
            oldPrice: "",
            image: assets.Shop3,
        },
    ];

    return (
        <div className="tw:min-h-screen tw:bg-[#EDF4F1] tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:overflow-hidden">

            <div className="tw:max-w-full tw:2xl:max-w-350 tw:mx-auto tw:grid tw:grid-cols-1 tw:lg:grid-cols-4 tw:gap-8">

                {/* FILTER SIDEBAR */}
                <div className="tw:bg-white tw:rounded-2xl tw:p-5 tw:sm:p-6 tw:shadow-sm tw:h-fit">

                    <h3 className="tw:text-primary tw:font-playfair tw:font-semibold tw:mb-8 tw:text-[28px] tw:sm:text-[32px]">
                        Refine
                    </h3>

                    {/* CATEGORY */}
                    <div className="tw:mb-10">

                        <h4 className="tw:font-montserrat tw:font-semibold tw:text-[14px] tw:tracking-[2px] tw:uppercase tw:mb-5">
                            Category
                        </h4>

                        <div className="tw:flex tw:flex-col tw:gap-4 tw:text-sm">

                            <div className="tw:flex tw:items-center tw:gap-3 tw:font-montserrat">
                                <Checkbox inputId="subject1" name="study" value="Digital Thermometers" onChange={Subjects} checked={subject.includes('Digital Thermometers')} />
                                <label htmlFor="subject1">Digital Thermometers</label>
                            </div>

                            <div className="tw:flex tw:items-center tw:gap-3 tw:font-montserrat">
                                <Checkbox inputId="ingredient2" name="study" value="Smart Scales" onChange={Subjects} checked={subject.includes('Smart Scales')} />
                                <label htmlFor="subject2">Smart Scales</label>
                            </div>

                            <div className="tw:flex tw:items-center tw:gap-3 tw:font-montserrat">
                                <Checkbox inputId="ingredient3" name="study" value="Precision Timers" onChange={Subjects} checked={subject.includes('Precision Timers')} />
                                <label htmlFor="subject3">Precision Timers</label>
                            </div>

                            <div className="tw:flex tw:items-center tw:gap-3 tw:font-montserrat">
                                <Checkbox inputId="ingredient4" name="study" value="Infrared Sensors" onChange={Subjects} checked={subject.includes('Infrared Sensors')} />
                                <label htmlFor="subject4">Infrared Sensors</label>
                            </div>
                        </div>
                    </div>

                    {/* PRICE */}
                    <div className="tw:mb-10">

                        <h4 className="tw:font-montserrat tw:font-semibold tw:text-[14px] tw:tracking-[2px] tw:uppercase tw:mb-5">
                            Price Range
                        </h4>

                        <input type="range" className="tw:w-full" />

                        <div className="tw:flex tw:justify-between tw:text-xs tw:text-gray-500 tw:mt-2">
                            <span>₹5</span>
                            <span>₹50</span>
                        </div>
                    </div>

                    {/* RATING */}
                    <div>

                        <h4 className="tw:font-montserrat tw:font-semibold tw:text-[14px] tw:tracking-[2px] tw:uppercase tw:mb-5">
                            Chef Rating
                        </h4>

                        <Rating
                            value={value}
                            onChange={(e) => setValue(e.value)}
                            cancel={false}
                            pt={{
                                onIcon: {
                                    style: {
                                        color: "#F5A623"
                                    }
                                }
                            }}
                        />
                    </div>
                </div>

                {/* PRODUCT SIDE */}
                <div className="tw:lg:col-span-3">

                    {/* TOPBAR */}
                    <div className="tw:flex tw:flex-col tw:md:flex-row tw:justify-between tw:items-start tw:md:items-center tw:gap-4 tw:mb-8">

                        <p className="tw:text-sm tw:text-gray-500">
                            Smart Utensils
                        </p>

                        <p className="tw:text-sm tw:text-gray-500">
                            24 precision tools found
                        </p>

                        <div className="tw:flex tw:items-center tw:gap-3">

                            <span className="tw:text-sm tw:font-medium">
                                Sort By:
                            </span>

                            <Dropdown
                                value="popularity"
                                options={sortOptions}
                                optionLabel="label"
                                placeholder="Select"
                                className="tw:w-full tw:sm:w-52"
                            />
                        </div>
                    </div>

                    {/* PRODUCT GRID */}
                    <div className="tw:grid tw:grid-cols-1 tw:sm:grid-cols-2 tw:xl:grid-cols-3 tw:gap-6">

                        {books.map((book) => (
                            <Card
                                key={book.id}
                                className="tw:rounded-2xl tw:overflow-hidden tw:shadow-sm tw:border-0! tw:bg-white!"
                            >

                                {/* IMAGE SECTION */}
                                <div className="tw:relative tw:rounded-xl tw:overflow-hidden">

                                    {/* BADGE */}
                                    {book.badge && (
                                        <span className="tw:absolute tw:top-4 tw:left-4 tw:z-10 tw:bg-[#F5A623] tw:text-white tw:text-[10px] tw:px-3 tw:py-1 tw:rounded-full tw:tracking-[1px]">
                                            {book.badge}
                                        </span>
                                    )}

                                    {/* HEART BUTTON */}
                                    <Button
                                        onClick={() => toggleWishlist(book.id)}
                                        className="tw:absolute tw:top-4 tw:right-4 tw:z-10 tw:w-10! tw:h-10! tw:rounded-full! tw:bg-black/20! tw:backdrop-blur-sm tw:border-none! hover:tw:bg-black/40! tw:transition tw:focus:shadow-none!"
                                    >
                                        <i
                                            className={`tw:text-[15px] ${wishlist.includes(book.id)
                                                    ? 'pi pi-heart-fill tw:text-red-500'
                                                    : 'pi pi-heart tw:text-white'
                                                }`}
                                        ></i>
                                    </Button>

                                    {/* PRODUCT IMAGE */}
                                    <img
                                        src={book.image}
                                        alt={book.title}
                                        className="tw:w-full tw:h-70 tw:sm:h-80 tw:object-cover tw:transition tw:duration-700 hover:tw:scale-105"
                                    />
                                </div>

                                {/* CONTENT */}
                                <div className="tw:pt-5">

                                    <div className="tw:flex tw:justify-between tw:gap-4">

                                        <h3 className="tw:font-playfair tw:font-semibold tw:text-[#0D4037] tw:leading-snug tw:text-[26px] tw:sm:text-[30px]">
                                            {book.title}
                                        </h3>
                                    </div>

                                    <p className="tw:text-sm tw:text-gray-500 tw:mt-2 tw:leading-relaxed">
                                        {book.author}
                                    </p>

                                    {/* PRICE + CART */}
                                    <div className="tw:flex tw:justify-between tw:items-center tw:mt-6">

                                        <div>

                                            <span className="tw:text-[28px] tw:sm:text-[32px] tw:font-bold tw:text-[#0D6B5F]">
                                                {book.price}
                                            </span>

                                            {book.oldPrice && (
                                                <span className="tw:text-sm tw:text-gray-400 tw:line-through tw:ml-2">
                                                    {book.oldPrice}
                                                </span>
                                            )}
                                        </div>

                                        <Button
                                            icon="pi pi-cart-plus"
                                            rounded
                                            className="tw:bg-transparent! tw:text-primary! tw:border tw:border-primary! tw:w-11! tw:h-11! tw:focus:shadow-none!"
                                        />
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}