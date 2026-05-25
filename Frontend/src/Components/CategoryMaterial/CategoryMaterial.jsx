import { Card } from "primereact/card";
import { Checkbox } from "primereact/checkbox";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import assets from '../../assets/assets'
import { useState } from "react";

export default function CategoryMaterial() {

    const sortOptions = [
        { label: "Newest", value: "newest" },
        { label: "Popularity", value: "popularity" },
        { label: "Price: Low to High", value: "low" },
        { label: "Price: High to Low", value: "high" },
    ];

    const [subject, setSubject] = useState([]);
    const [wishlist, setWishlist] = useState([]);

    const Subjects = (e) => {
        let _subject = [...subject];

        if (e.checked)
            _subject.push(e.value);
        else
            _subject.splice(_subject.indexOf(e.value), 1);

        setSubject(_subject);
    }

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
            badge: "SMART TECH",
            title: "CulinaProbe Gen 2",
            author: "MEAT MANAGEMENT",
            price: "$189.00",
            image: assets.Category1,
            rating: "4.8"
        },
        {
            id: 2,
            badge: "",
            title: "AeroScale Pro",
            author: "PRECISION WEIGHING",
            price: "$245.00",
            image: assets.Category2,
            rating: "4.7"
        },
        {
            id: 3,
            badge: "",
            title: "SonicWhisk Pro",
            author: "SMART MIXING",
            price: "$320.00",
            image: assets.Category3,
            rating: "4.9"
        },
    ];

    return (
        <div className="tw:min-h-screen tw:bg-[#F8F5EE] tw:px-4 tw:sm:px-6 tw:md:px-8 tw:lg:px-16 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:overflow-hidden">

            <div className="tw:max-w-full tw:2xl:max-w-350 tw:mx-auto tw:grid tw:grid-cols-1 tw:lg:grid-cols-4 tw:gap-8 tw:lg:gap-10">

                <div className="tw:w-full">

                    <div className="tw:bg-transparent tw:h-fit">

                        <h3 className="tw:text-[#0D4037] tw:text-[13px] tw:font-semibold tw:tracking-[2px] tw:uppercase tw:mb-6 tw:font-montserrat">
                            Material
                        </h3>

                        <div className="tw:mb-10">

                            <div className="tw:space-y-4">

                                <div className="tw:flex tw:items-center tw:gap-3 tw:font-montserrat tw:text-[15px] tw:text-[#495651]">
                                    <Checkbox
                                        inputId="subject1"
                                        name="study"
                                        value="Stainless Steel"
                                        onChange={Subjects}
                                        checked={subject.includes('Stainless Steel')}
                                    />
                                    <label htmlFor="subject1">Stainless Steel</label>
                                </div>

                                <div className="tw:flex tw:items-center tw:gap-3 tw:font-montserrat tw:text-[15px] tw:text-[#495651]">
                                    <Checkbox
                                        inputId="ingredient2"
                                        name="study"
                                        value="Copper Edition"
                                        onChange={Subjects}
                                        checked={subject.includes('Copper Edition')}
                                    />
                                    <label htmlFor="subject2">Copper Edition</label>
                                </div>

                                <div className="tw:flex tw:items-center tw:gap-3 tw:font-montserrat tw:text-[15px] tw:text-[#495651]">
                                    <Checkbox
                                        inputId="ingredient3"
                                        name="study"
                                        value="Pro Silicone"
                                        onChange={Subjects}
                                        checked={subject.includes('Pro Silicone')}
                                    />
                                    <label htmlFor="subject3">Pro Silicone</label>
                                </div>

                            </div>
                        </div>

                        <div className="tw:mb-10">

                            <h4 className="tw:text-[#0D4037] tw:text-[13px] tw:font-semibold tw:tracking-[2px] tw:uppercase tw:mb-6 tw:font-montserrat">
                                Price Range
                            </h4>

                            <input type="range" className="tw:w-full" />

                            <div className="tw:flex tw:justify-between tw:text-[12px] tw:text-[#707975] tw:mt-2">
                                <span>$50</span>
                                <span>$1000+</span>
                            </div>
                        </div>

                        <div>

                            <h4 className="tw:text-[#0D4037] tw:text-[13px] tw:font-semibold tw:tracking-[2px] tw:uppercase tw:mb-6 tw:font-montserrat">
                                Smart Features
                            </h4>

                            <div className="tw:flex tw:flex-wrap tw:gap-3">

                                <span className="tw:px-4 tw:py-2 tw:bg-[#EEF2EF] tw:rounded-full tw:text-[12px] tw:text-[#4E5A56]">
                                    Bluetooth 5.0
                                </span>

                                <span className="tw:px-4 tw:py-2 tw:bg-[#EEF2EF] tw:rounded-full tw:text-[12px] tw:text-[#4E5A56]">
                                    App Sync
                                </span>

                                <span className="tw:px-4 tw:py-2 tw:bg-[#EEF2EF] tw:rounded-full tw:text-[12px] tw:text-[#4E5A56]">
                                    Haptic Feedback
                                </span>

                            </div>
                        </div>
                    </div>
                </div>

                <div className="tw:lg:col-span-3">

                    <div className="tw:flex tw:flex-col tw:sm:flex-row tw:justify-between tw:items-start tw:sm:items-center tw:gap-4 tw:mb-8">

                        <p className="tw:text-[12px] tw:tracking-[2px] tw:text-[#7A827E] tw:uppercase">
                            Showing 24 of 86 Items
                        </p>

                        <div className="tw:flex tw:items-center tw:gap-3">
                            <span className="tw:text-[14px] tw:font-semibold tw:text-[#0D4037]">
                                Sort by:
                            </span>

                            <Dropdown
                                value="newest"
                                options={sortOptions}
                                optionLabel="label"
                                placeholder="Select"
                                className="tw:w-45 tw:focus:shadow-none! tw:border-none!"
                            />
                        </div>
                    </div>

                    <div className="tw:grid tw:grid-cols-1 tw:sm:grid-cols-2 tw:xl:grid-cols-3 tw:gap-6">

                        {books.map((book) => (
                            <Card
                                key={book.id}
                                className="tw:overflow-hidden tw:shadow-none! tw:border-0! tw:rounded-none! tw:bg-white!"
                            >

                                <div className="tw:relative">

                                    {book.badge && (
                                        <span className="tw:absolute tw:top-4 tw:left-4 tw:z-10 tw:bg-[#8E6A09] tw:text-white tw:text-[10px] tw:px-3 tw:py-1 tw:tracking-[1px] tw:uppercase">
                                            {book.badge}
                                        </span>
                                    )}

                                    <Button
                                        onClick={() => toggleWishlist(book.id)}
                                        className="tw:absolute tw:top-4 tw:right-4 tw:z-10 tw:w-9! tw:h-9! tw:flex tw:items-center tw:justify-center tw:rounded-full! tw:bg-black/20! tw:backdrop-blur-sm tw:border-none! hover:tw:bg-black/40! tw:transition tw:focus:shadow-none!"
                                    >
                                        <i
                                            className={`tw:text-[14px] ${wishlist.includes(book.id)
                                                    ? 'pi pi-heart-fill tw:text-red-500'
                                                    : 'pi pi-heart tw:text-white'
                                                }`}
                                        ></i>
                                    </Button>

                                    <img
                                        src={book.image}
                                        alt={book.title}
                                        className="tw:w-full tw:h-70 tw:sm:h-80 tw:object-cover"
                                    />
                                </div>

                                <div className="tw:px-1 tw:pt-5">

                                    <p className="tw:text-[11px] tw:text-[#7A827E] tw:tracking-[1px] tw:uppercase tw:mb-2">
                                        {book.author}
                                    </p>

                                    <h3 className="tw:font-playfair tw:text-[#0D4037] tw:leading-tight tw:text-[32px] tw:sm:text-[38px] tw:mb-6">
                                        {book.title}
                                    </h3>

                                    <div className="tw:flex tw:justify-between tw:items-center">

                                        <div className="tw:flex tw:items-center tw:gap-3">
                                            <span className="tw:text-[#0D4037] tw:font-semibold tw:text-[28px]">
                                                {book.price}
                                            </span>
                                        </div>

                                        <div className="tw:flex tw:items-center tw:gap-1">
                                            <i className="pi pi-star-fill tw:text-[#D2A43C] tw:text-[12px]"></i>

                                            <span className="tw:text-[#495651] tw:text-[13px]">
                                                {book.rating}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    <div className="tw:flex tw:justify-center tw:mt-12 tw:sm:mt-14">

                        <Button
                            label="Show More Tools"
                            className="tw:bg-transparent! tw:border! tw:border-[#0D4037]! tw:text-[#0D4037]! tw:px-10! tw:py-4! tw:rounded-sm! tw:tracking-[2px] tw:text-[13px] tw:uppercase tw:font-medium! hover:tw:bg-[#0D4037]! hover:tw:text-white! tw:transition tw:focus:shadow-none! tw:w-full tw:sm:w-auto"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}