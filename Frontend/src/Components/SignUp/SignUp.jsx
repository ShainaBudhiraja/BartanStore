import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import { FloatLabel } from "primereact/floatlabel";
import axios from "axios";
import assets from "../../assets/assets";

import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { Formik, Form } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
    name: Yup.string()
        .min(3, "Minimum 3 characters")
        .required("Full name is required"),

    email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),

    password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password is required"),

    terms: Yup.boolean()
        .oneOf([true], "Accept terms and conditions")
});

const SignUp = () => {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const handleRegister = async (values) => {

        setLoading(true);
        setError("");

        try {

            const res = await axios.post(
                "http://localhost:5000/api/users/register",
                values
            );

            console.log("response:", res.data);

            navigate("/");

        } catch (error) {

            console.log(error);

            setError(
                error.response?.data?.message ||
                "Something went wrong"
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <Formik
            initialValues={{
                name: "",
                email: "",
                password: "",
                terms: false
            }}
            validationSchema={validationSchema}
            onSubmit={handleRegister}
        >

            {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                setFieldValue
            }) => (

                <div className="tw:min-h-screen tw:flex tw:items-center tw:justify-center tw:p-4 tw:sm:p-5 tw:overflow-hidden">

                    <div className="tw:w-full tw:max-w-full tw:2xl:max-w-375 tw:bg-white tw:flex tw:flex-col tw:lg:flex-row tw:overflow-hidden">

                        <div
                            className="tw:relative tw:w-full tw:lg:flex-1 tw:min-h-125 tw:sm:min-h-162.5 tw:lg:min-h-225 tw:bg-cover tw:bg-center"
                            style={{
                                backgroundImage: `url(${assets.Up})`,
                            }}
                        >

                            <div className="tw:absolute tw:inset-0 tw:bg-[#003C34]/80"></div>

                            <div className="tw:relative tw:z-10 tw:h-full tw:flex tw:flex-col tw:justify-between tw:p-6 tw:sm:p-8 tw:md:p-10 tw:lg:p-14">

                                <div></div>

                                <div className="tw:max-w-full tw:lg:max-w-162.5">

                                    <h1 className="tw:text-[#F5D06F] tw:font-playfair tw:font-semibold tw:leading-none tw:text-[46px] tw:sm:text-[58px] tw:md:text-[72px] tw:lg:text-[88px] tw:mb-4">
                                        Culina Smart
                                    </h1>

                                    <p className="tw:text-white tw:font-playfair tw:leading-tight tw:max-w-full tw:lg:max-w-150 tw:text-[28px] tw:sm:text-[36px] tw:md:text-[46px] tw:lg:text-[58px] tw:mb-8">
                                        The art of precision meets the soul of the kitchen.
                                    </p>

                                    <Button
                                        label="JOIN THE ELITE CIRCLE OF MODERN CHEFS"
                                        icon="pi pi-star-fill"
                                        iconPos="left"
                                        className="tw:w-full tw:sm:w-auto tw:bg-white! tw:text-[#003C34]! tw:border-none! tw:px-6! tw:sm:px-8! tw:py-4! tw:rounded-md tw:font-semibold! tw:tracking-[2px] tw:text-[11px] tw:sm:text-[12px] tw:focus:shadow-none!"
                                    />

                                </div>

                                <div className="tw:flex tw:justify-start tw:lg:justify-end tw:mt-10 tw:lg:mt-0">

                                    <div className="tw:w-full tw:sm:max-w-[320px] tw:bg-white/90 tw:p-5 tw:sm:p-6 tw:rounded-md tw:backdrop-blur-md">

                                        <div className="tw:mb-8">

                                            <div className="tw:flex tw:items-center tw:gap-3 tw:mb-3">

                                                <i className="pi pi-cog tw:text-[#003C34] tw:text-[18px]"></i>

                                                <h3 className="tw:text-[#003C34] tw:text-[12px] tw:font-bold tw:tracking-[2px]">
                                                    PRECISION AI
                                                </h3>

                                            </div>

                                            <p className="tw:text-gray-600 tw:text-[14px] tw:leading-7">
                                                Intelligent temperature control for perfect results every time.
                                            </p>

                                        </div>

                                        <div>

                                            <div className="tw:flex tw:items-center tw:gap-3 tw:mb-3">

                                                <i className="pi pi-globe tw:text-[#003C34] tw:text-[18px]"></i>

                                                <h3 className="tw:text-[#003C34] tw:text-[12px] tw:font-bold tw:tracking-[2px]">
                                                    SUSTAINABLE
                                                </h3>

                                            </div>

                                            <p className="tw:text-gray-600 tw:text-[14px] tw:leading-7">
                                                Crafted with ethically sourced materials and energy-efficient tech.
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                        <Form className="tw:w-full tw:lg:w-105 tw:xl:w-115 tw:bg-[#F7F7F5] tw:px-5 tw:sm:px-8 tw:md:px-10 tw:lg:px-12 tw:py-10 tw:sm:py-12 tw:md:py-14 tw:lg:py-16 tw:flex tw:flex-col tw:justify-between">

                            <div>

                                <h2 className="tw:text-primary tw:font-playfair tw:font-semibold tw:leading-tight tw:text-[38px] tw:sm:text-[48px] tw:md:text-[58px] tw:mb-3">
                                    Create Account
                                </h2>

                                <p className="tw:text-gray-500 tw:leading-relaxed tw:text-[15px] tw:sm:text-[16px] tw:md:text-[18px]">
                                    Begin your journey towards culinary excellence.
                                </p>

                                <div className="tw:mt-10 tw:sm:mt-12 tw:flex tw:flex-col tw:gap-7">

                                    <div>

                                        <label className="tw:block tw:text-[#123B34] tw:text-[12px] tw:font-bold tw:tracking-[3px] tw:mb-4">
                                            FULL NAME
                                        </label>

                                        <FloatLabel>

                                            <InputText
                                                name="name"
                                                value={values.name}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                className="tw:w-full tw:bg-transparent! tw:border-0! tw:border-b! tw:border-gray-300! tw:rounded-none! tw:px-0! tw:pb-3! tw:shadow-none! tw:text-[14px] tw:sm:text-[15px] focus:tw:shadow-none!"
                                            />

                                        </FloatLabel>

                                        {
                                            touched.name && errors.name && (
                                                <p className="tw:text-red-500 tw:text-sm tw:mt-2">
                                                    {errors.name}
                                                </p>
                                            )
                                        }

                                    </div>

                                    <div>

                                        <label className="tw:block tw:text-[#123B34] tw:text-[12px] tw:font-bold tw:tracking-[3px] tw:mb-4">
                                            EMAIL ADDRESS
                                        </label>

                                        <FloatLabel>

                                            <InputText
                                                name="email"
                                                value={values.email}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                className="tw:w-full tw:bg-transparent! tw:border-0! tw:border-b! tw:border-gray-300! tw:rounded-none! tw:px-0! tw:pb-3! tw:shadow-none! tw:text-[14px] tw:sm:text-[15px] focus:tw:shadow-none!"
                                            />

                                        </FloatLabel>

                                        {
                                            touched.email && errors.email && (
                                                <p className="tw:text-red-500 tw:text-sm tw:mt-2">
                                                    {errors.email}
                                                </p>
                                            )
                                        }

                                    </div>

                                    <div>

                                        <label className="tw:block tw:text-[#123B34] tw:text-[12px] tw:font-bold tw:tracking-[3px] tw:mb-4">
                                            PASSWORD
                                        </label>

                                        <FloatLabel>

                                            <Password
                                                name="password"
                                                value={values.password}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                feedback={false}
                                                toggleMask
                                                className="tw:w-full"
                                                inputClassName="tw:w-full tw:bg-transparent! tw:border-0! tw:border-b! tw:border-gray-300! tw:rounded-none! tw:px-0! tw:pb-3! tw:shadow-none! tw:text-[14px] tw:sm:text-[15px] focus:tw:shadow-none!"
                                            />

                                        </FloatLabel>

                                        {
                                            touched.password && errors.password && (
                                                <p className="tw:text-red-500 tw:text-sm tw:mt-2">
                                                    {errors.password}
                                                </p>
                                            )
                                        }

                                    </div>

                                    <div className="tw:flex tw:items-start tw:gap-3">

                                        <Checkbox
                                            checked={values.terms}
                                            onChange={(e) =>
                                                setFieldValue("terms", e.checked)
                                            }
                                        />

                                        <p className="tw:text-[13px] tw:sm:text-[14px] tw:text-gray-500 tw:leading-6">
                                            I agree to the Terms of Service and Privacy Policy.
                                        </p>

                                    </div>

                                    {
                                        touched.terms && errors.terms && (
                                            <p className="tw:text-red-500 tw:text-sm">
                                                {errors.terms}
                                            </p>
                                        )
                                    }

                                    {
                                        error && (
                                            <p className="tw:text-red-500 tw:text-sm">
                                                {error}
                                            </p>
                                        )
                                    }

                                    <Button
                                        type="submit"
                                        label={
                                            loading
                                                ? "Creating..."
                                                : "CREATE MASTER PROFILE"
                                        }
                                        icon={!loading ? "pi pi-arrow-right" : ""}
                                        iconPos="right"
                                        disabled={loading}
                                        className="tw:w-full tw:bg-[#003C34]! tw:border-none! tw:py-4! tw:text-[12px]! tw:sm:text-[13px]! tw:tracking-[2px]! tw:font-semibold! tw:focus:shadow-none!"
                                    />

                                    <p className="tw:text-center tw:text-gray-500 tw:text-[14px] tw:leading-relaxed">

                                        Already have an account?{" "}

                                        <span
                                            className="tw:text-[#B38B2D] tw:cursor-pointer"
                                            onClick={() => navigate('/')}
                                        >
                                            Sign In
                                        </span>

                                    </p>

                                </div>

                            </div>

                            <div className="tw:flex tw:justify-center tw:gap-8 tw:sm:gap-12 tw:md:gap-14 tw:mt-12 tw:sm:mt-14 tw:md:mt-16">

                                <div className="tw:flex tw:flex-col tw:items-center">

                                    <i className="pi pi-shield tw:text-gray-500 tw:text-[16px]"></i>

                                    <p className="tw:text-[10px] tw:sm:text-[11px] tw:text-gray-500 tw:tracking-[2px] tw:mt-2">
                                        SECURE
                                    </p>

                                </div>

                                <div className="tw:flex tw:flex-col tw:items-center">

                                    <i className="pi pi-lock tw:text-gray-500 tw:text-[16px]"></i>

                                    <p className="tw:text-[10px] tw:sm:text-[11px] tw:text-gray-500 tw:tracking-[2px] tw:mt-2">
                                        PRIVACY
                                    </p>

                                </div>

                                <div className="tw:flex tw:flex-col tw:items-center">

                                    <i className="pi pi-star tw:text-gray-500 tw:text-[16px]"></i>

                                    <p className="tw:text-[10px] tw:sm:text-[11px] tw:text-gray-500 tw:tracking-[2px] tw:mt-2">
                                        PREMIUM
                                    </p>

                                </div>

                            </div>

                        </Form>

                    </div>

                </div>

            )}

        </Formik>
    );
};

export default SignUp;