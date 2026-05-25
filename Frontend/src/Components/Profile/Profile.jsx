import { Button } from "primereact/button";
import { Card } from "primereact/card";
import assets from "../../assets/assets";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import MyContext from '../Context/MyContext'

const Profile = () => {
    const navigate = useNavigate();
    const [activeMenu, setActiveMenu] = useState("PROFILE");
    const menus = [
        {
            name: "PROFILE",
            icon: "pi pi-user"
        },
        {
            name: "ORDERS",
            icon: "pi pi-shopping-bag"
        },
        {
            name: "ADDRESSES",
            icon: "pi pi-map-marker"
        },
        {
            name: "WISHLIST",
            icon: "pi pi-heart"
        },
        {
            name: "SECURITY",
            icon: "pi pi-shield"
        }
    ];

    const { user } = useContext(MyContext);
    if (!user) {
        return <h1>Please Login</h1>;
    }

    return (
        <div className="tw:min-h-screen tw:bg-[#f5f5f3] tw:flex tw:items-center tw:justify-center tw:p-8">
            <div className="tw:w-full tw:max-w-7xl tw:flex tw:gap-10">
                <div className="tw:w-60 tw:bg-transparent tw:pt-8">
                    <div className="tw:mb-10">
                        <p className="tw:text-primary tw:text-sm tw:font-playfair">Account</p>
                        <h2 className="tw:text-fifth tw:text-xl tw:font-montserrat">
                            {user?.name}
                        </h2>
                    </div>
                    <div className="tw:flex tw:flex-col tw:gap-3">
                        {
                            menus.map((menu, index) => (
                                <div
                                    key={index}
                                    onClick={() => setActiveMenu(menu.name)}
                                    className={`tw:flex tw:items-center tw:gap-3 tw:px-5 tw:py-4 tw:rounded-sm tw:cursor-pointer tw:transition-all tw:duration-300
                            ${activeMenu === menu.name
                                            ? "tw:bg-primary tw:text-white"
                                            : "tw:text-primary hover:tw:bg-[#005846] hover:tw:text-white"
                                        }
                        `}
                                >
                                    <i className={menu.icon}></i>
                                    <span className="tw:text-sm tw:tracking-wide">
                                        {menu.name}
                                    </span>
                                </div>
                            ))
                        }
                        <div className="tw:border-t tw:border-gray-300 tw:my-4"></div>
                        <div className="tw:flex tw:items-center tw:gap-3 tw:px-5 tw:py-4 tw:text-[#BA1A1A] tw:cursor-pointer">
                            <i className="pi pi-sign-out"></i>
                            <span className="tw:text-sm" onClick={() => navigate('/')}>
                                LOGOUT
                            </span>
                        </div>
                    </div>
                </div>
                <div className="tw:flex-1 tw:bg-white tw:p-10 tw:rounded-sm tw:shadow-sm">
                    <div className="tw:flex tw:justify-between tw:items-start tw:pb-10 tw:border-b tw:border-gray-200">
                        <div>
                            <h3 className="tw:text-primary tw:text-lg tw:font-playfair">
                                Profile Details
                            </h3>
                            <p className="tw:text-fifth tw:font-montserrat tw:text-sm tw:leading-7 tw:max-w-125 tw:mt-4">
                                Manage your culinary profile and premium membership preferences
                                from your personalized dashboard.
                            </p>
                        </div>
                        <Button
                            label="EDIT PROFILE"
                            icon="pi pi-pencil"
                            className="tw:bg-secondary! tw:border-none! tw:px-6 tw:py-3 tw:text-white tw:rounded-sm tw:focus:shadow-none!"
                        />
                    </div>
                    <div className="tw:flex tw:items-center tw:gap-6 tw:py-10">
                        <div className="tw:relative">
                            <img
                                src={assets.Profile1}
                                alt="profile"
                                className="tw:w-22.5 tw:h-22.5 tw:object-cover tw:rounded-lg tw:border-2 tw:border-secondary"
                            />
                            <div className="tw:absolute tw:-bottom-1 tw:-right-1 tw:bg-secondary tw:w-7 tw:h-7 tw:rounded-md tw:flex tw:items-center tw:justify-center tw:font-montserrat">
                                <i className="pi pi-camera tw:text-white tw:text-xs"></i>
                            </div>
                        </div>
                        <div>
                            <p className="tw:text-primary tw:font-playfair tw:mt-2 tw:text-4xl">
                                {user?.name}
                            </p>
                        </div>
                    </div>
                    <div className="tw:grid tw:grid-cols-2 tw:gap-x-14 tw:gap-y-10">
                        <div>
                            <p className="tw:text-[#a4b6b1] tw:font-montserrat tw:text-sm tw:tracking-[3px] tw:mb-2">
                                FULL NAME
                            </p>
                            <p className="tw:text-primary tw:font-montserrat">{user?.name}</p>
                            <div className="tw:border-b tw:border-gray-200 tw:mt-3"></div>
                        </div>
                        <div>
                            <p className="tw:text-[#a4b6b1] tw:text-sm tw:tracking-[3px] tw:mb-2 tw:font-montserrat">
                                EMAIL ADDRESS
                            </p>
                            <p className="tw:text-primary tw:font-montserrat">
                                {user?.email}
                            </p>
                            <div className="tw:border-b tw:border-gray-200 tw:mt-3"></div>
                        </div>
                    </div>
                    <div className="tw:flex tw:gap-6 tw:mt-14">
                        <Card className="tw:flex-1 tw:bg-[#f7f9f7] tw:shadow-none">
                            <div className="tw:text-center tw:py-5">
                                <p className="tw:text-secondary tw:text-sm tw:tracking-[3px] tw:font-montserrat">
                                    TOTAL ORDERS
                                </p>
                                <h1 className="tw:text-primary tw:text-5xl tw:font-montserrat tw:mt-5">
                                    24
                                </h1>
                            </div>
                        </Card>
                        <Card className="tw:flex-1 tw:bg-[#f7f9f7] tw:shadow-none">
                            <div className="tw:text-center tw:py-5">
                                <p className="tw:text-[#d4af37] tw:text-sm tw:tracking-[3px]">
                                    CULINA POINTS
                                </p>
                                <h1 className="tw:text-[#005846] tw:text-5xl tw:font-serif tw:mt-5">
                                    1,420
                                </h1>
                            </div>
                        </Card>
                        <Card className="tw:flex-1 tw:bg-[#f7f9f7] tw:shadow-none">
                            <div className="tw:text-center tw:py-5">
                                <p className="tw:text-[#d4af37] tw:text-sm tw:tracking-[3px]">
                                    MEMBER SINCE
                                </p>
                                <h1 className="tw:text-[#005846] tw:text-5xl tw:font-serif tw:mt-5">
                                    2021
                                </h1>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;