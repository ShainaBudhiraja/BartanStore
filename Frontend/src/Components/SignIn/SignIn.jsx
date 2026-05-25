import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import assets from "../../assets/assets";
import './SignIn.css';
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FloatLabel } from "primereact/floatlabel";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useContext } from "react";
import MyContext from "../Context/MyContext";

const SignIn = () => {

    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { login } = useContext(MyContext);

    const validationSchema = Yup.object({
        email: Yup.string()
            .email("Invalid email format")
            .required("Email is required"),
        password: Yup.string()
            .min(6, "Minimum 6 characters")
            .required("Password is required"),
    });

    const handleLogin = async (values) => {

        setLoading(true);
        setError("");

        try {

            const res = await axios.post(
                "http://localhost:5000/api/users/login",
                values
            );

            console.log("Login Response:", res.data);

            localStorage.setItem(
                "token",
                res.data.token
            );

            login(res.data.user);
            
            navigate("/home");

        } catch (error) {

            console.log(error);

            setError(
                error.response?.data?.message ||
                "Login failed"
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={validationSchema}
            onSubmit={handleLogin}
        >
            {({
                values,
                handleChange,
                handleBlur,
                errors,
                touched
            }) => (

                <div className="tw:min-h-screen tw:w-full tw:relative tw:overflow-hidden tw:font-[Montserrat]">

                    <img
                        src={assets.In}
                        alt="Kitchen"
                        className="tw:absolute tw:inset-0 tw:w-full tw:h-full tw:object-cover"
                    />

                    <div className="tw:absolute tw:inset-0 tw:bg-[#012b26]/75"></div>

                    <div className="tw:relative tw:z-10 tw:flex tw:flex-col tw:md:flex-row tw:items-center tw:justify-center lg:tw:justify-between tw:min-h-screen tw:px-5 sm:tw:px-8 md:tw:px-10 lg:tw:px-14 tw:py-10 tw:gap-10 lg:tw:gap-0 tw:md:mb-9">

                        <div className="tw:max-w-full lg:tw:max-w-125 tw:text-white tw:text-center lg:tw:text-left xl:tw:text-left tw:xl:max-w-160">

                            <p className="tw:text-[12px] sm:tw:text-[14px] md:tw:text-[15px] tw:xl:text-[18px] tw:tracking-[4px] tw:text-secondary tw:mb-6 tw:uppercase tw:font-montserrat">
                                The Art Of Intelligence
                            </p>

                            <h1 className="tw:text-[42px] sm:tw:text-[56px] md:tw:text-[64px] lg:tw:text-[72px] tw:leading-tight tw:font-semibold tw:mb-6 tw:text-white tw:font-playfair tw:xl:text-[50px]">
                                Culina Smart
                            </h1>

                            <p className="tw:text-[16px] sm:tw:text-[18px] md:tw:text-[20px] lg:tw:text-[22px] tw:leading-8 lg:tw:leading-10 tw:text-white tw:max-w-full lg:tw:max-w-125 tw:mb-10 tw:font-montserrat tw:xl:text-[20px]">
                                Elevate your culinary journey with precision engineering and
                                timeless design. Welcome back to the center of your smart kitchen.
                            </p>

                            <div className="tw:flex tw:items-center tw:justify-center lg:tw:justify-start tw:gap-4">

                                <div className="tw:w-12 sm:tw:w-16 tw:h-px tw:bg-secondary"></div>

                                <p className="tw:text-[12px] sm:tw:text-[14px] md:tw:text-[15px] tw:tracking-[2px] sm:tw:tracking-[3px] tw:text-secondary tw:uppercase tw:font-montserrat tw:xl:text-[20px]">
                                    Precision In Every Detail.
                                </p>

                            </div>
                        </div>
                        <Form
                            className="tw:w-full sm:tw:w-[90%] md:tw:w-[75%] lg:tw:w-full tw:max-w-108 tw:bg-white tw:px-5 sm:tw:px-7 tw:py-5 tw:rounded-sm tw:shadow-2xl tw:xl:max-w-120"
                        >

                            <div className="tw:mb-1">

                                <h2 className="tw:text-[48px] tw:font-playfair tw:font-semibold tw:text-primary">
                                    Sign In
                                </h2>

                                <p className="tw:text-fifth tw:text-[15px] tw:leading-7 tw:mb-5 tw:font-montserrat">
                                    Enter your credentials to access your smart kitchen.
                                </p>

                            </div>

                            <div className="tw:mb-4">

                                <label className="tw:block tw:text-[12px] tw:font-semibold tw:tracking-[2px] tw:text-primary tw:mb-2 tw:uppercase tw:font-montserrat">
                                    Email Address
                                </label>
                                <FloatLabel>
                                <InputText
                                    name="email"
                                    value={values.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="Kitchen@gmail.com"
                                    className="tw:w-full tw:h-12 tw:rounded-none tw:border tw:border-[#d7d7d7]! tw:px-4 tw:shadow-none! tw:focus:shadow-none!"
                                />
                                    </FloatLabel>
                                {
                                    touched.email && errors.email && (
                                        <p className="tw:text-red-500 tw:text-sm tw:mt-1">
                                            {errors.email}
                                        </p>
                                    )
                                }

                            </div>

                            <div className="tw:mb-8">

                                <div className="tw:flex tw:justify-between tw:items-center tw:mb-3">

                                    <label className="tw:text-[12px] tw:font-semibold tw:tracking-[2px] tw:text-primary tw:uppercase">
                                        Password
                                    </label>

                                    <button
                                        type="button"
                                        className="tw:text-[11px] tw:text-secondary tw:font-semibold tw:uppercase"
                                    >
                                        Forgot?
                                    </button>

                                </div>

                                <FloatLabel>

                                    <Password
                                        name="password"
                                        value={values.password}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder="••••••••"
                                        feedback={false}
                                        toggleMask
                                        inputClassName="tw:w-full tw:h-12 tw:rounded-none tw:border tw:border-[#d7d7d7]! tw:px-4 tw:shadow-none! tw:focus:shadow-none!"
                                        className="tw:w-full"
                                    />

                                </FloatLabel>

                                {
                                    touched.password && errors.password && (
                                        <p className="tw:text-red-500 tw:text-sm tw:mt-1">
                                            {errors.password}
                                        </p>
                                    )
                                }

                            </div>
                            {
                                error && (
                                    <p className="tw:text-red-500 tw:text-sm tw:mb-4">
                                        {error}
                                    </p>
                                )
                            }
                            <Button
                                type="submit"
                                label={loading ? "Signing In..." : "SIGN IN TO YOUR KITCHEN"}
                                icon={!loading ? "pi pi-arrow-right" : ""}
                                iconPos="right"
                                disabled={loading}
                                className="tw:w-full tw:h-14 tw:bg-primary! tw:border-none! tw:rounded-sm! tw:text-white! tw:text-[13px]! tw:tracking-[2px]! tw:font-montserrat! tw:focus:shadow-none!"
                            />


                            <div className="tw:flex tw:items-center tw:gap-4 tw:my-7">

                                <div className="tw:flex-1 tw:h-px tw:bg-[#e3e3e3]"></div>

                                <p className="tw:text-[11px] tw:text-[#999] tw:uppercase tw:tracking-[2px]">
                                    Or Continue With
                                </p>

                                <div className="tw:flex-1 tw:h-px tw:bg-[#e3e3e3]"></div>

                            </div>

                            <div className="tw:flex tw:gap-4 tw:mb-5">

                                <Button
                                    outlined
                                    type="button"
                                    className="tw:flex-1 tw:h-10 tw:border tw:border-[#d8d8d8]! tw:bg-white! tw:text-[#0b3b36]! tw:rounded-sm! tw:font-montserrat!"
                                >
                                    GOOGLE
                                </Button>

                                <Button
                                    outlined
                                    type="button"
                                    className="tw:flex-1 tw:h-10 tw:border tw:border-[#d8d8d8]! tw:bg-white! tw:text-[#0b3b36]! tw:rounded-sm! tw:font-montserrat!"
                                >
                                    APPLE
                                </Button>

                            </div>

                            <p className="tw:text-center tw:text-[14px] tw:text-fifth">

                                New to the collection?{" "}

                                <span
                                    className="tw:text-[#735C00] tw:font-semibold tw:cursor-pointer"
                                    onClick={() => navigate('/registration')}
                                >
                                    Create an Account
                                </span>

                            </p>

                        </Form>

                    </div>

                    <div className="tw:relative tw:md:absolute tw:bottom-6 tw:left-14 tw:right-14 tw:z-10 tw:flex tw:justify-between tw:items-center tw:text-[#c8c8c8] tw:text-[12px]">

                        <div>

                            <p className="tw:tracking-[5px] tw:mb-1">
                                EST. 1924
                            </p>

                            <p>
                                © 2024 Culina Smart. Precision in Every Detail.
                            </p>

                        </div>

                        <div className="tw:flex tw:gap-8 ">

                            <p className="tw:cursor-pointer">
                                Privacy Policy
                            </p>

                            <p className="tw:cursor-pointer">
                                Terms of Craft
                            </p>

                            <p className="tw:cursor-pointer">
                                Concierge
                            </p>

                        </div>

                    </div>

                </div>

            )}

        </Formik>
    );
};

export default SignIn;