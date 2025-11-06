import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import { validationSchema } from "../components/validateSchema";
import { useNavigate, useParams } from "react-router-dom";
import { AiOutlineArrowLeft } from "react-icons/ai";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import Loader from "../components/loader";

interface UserFormValues {
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
    skills: string[];
    availableSlots: string[];
    isActive: boolean;
    address: {
        street: string;
        city: string;
        zipcode: string;
    };
    company: {
        name: string;

    };
    role: "Admin" | "Editor" | "Viewer" | "";
}

const initialValues: UserFormValues = {
    name: "",
    username: "",
    email: "",
    phone: "",
    website: "",
    skills: [""],
    availableSlots: [""],
    isActive: false,
    address: {
        street: "",
        city: "",
        zipcode: "",
    },
    company: {
        name: ""
    },
    role: ""
};

export const UserForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const BASE_URL = import.meta.env.VITE_REACT_APP_API_URL;
    const [selectedUser, setSelectedUser] = useState<UserFormValues | null>(null);
    const [loader, setLoader] = useState(false);

    const handleSubmit = async (values: UserFormValues) => {
        try {
            const { name, username, email, phone, website, isActive, skills, availableSlots, address: { street, city, zipcode }, company: { name: companyName }, role } = values;
            const payload = {
                name: name,
                username: username,
                email: email,
                phone: phone,
                website: website,
                isActive: isActive,
                skills: skills,
                availableSlots: availableSlots,
                address: {
                    street: street,
                    city: city,
                    zipcode: zipcode
                },
                company: {
                    name: companyName
                },
                role: role
            }
            console.log({ payload });
            let response;
            if (id) {
                // Update existing user
                response = await axios.patch(`${BASE_URL}/users/${id}`, payload);
                console.log('update response:', response);

                if (response.status === 200) {
                    console.log('updated!');
                    toast.success('User updated successfully!');
                } else {
                    toast.error('User is not updated!')
                }
            } else {
                // Add new user
                response = await axios.post(`${BASE_URL}/users`, payload);
                console.log('add response:', response);

                if (response.status === 201) {
                    toast.success('User added successfully!');
                } else {
                    toast.success('User is not added!');
                }
            }
            gobackHandler()
        } catch (error) {
            console.log(error);
            toast.error('Something went wrong. Please try again!');
        }
    };
    console.log({ selectedUser });

    const getUserDataById = async () => {
        setLoader(true)
        try {
            const response = await axios.get(`${BASE_URL}/users/${id}`);
            if (response.status) {
                const user: UserFormValues = response?.data;
                const formatedData = {
                    ...user,
                    availableSlots: user.availableSlots?.map((date: string) =>
                        new Date(date).toISOString().slice(0, 16)
                    ) || [""],
                }
                setSelectedUser(formatedData)
                setLoader(false)
            }
        } catch (error) {
            setSelectedUser(null)
            setLoader(false)
        }
    }

    useEffect(() => {
        getUserDataById()
    }, [id])


    const gobackHandler = () => {
        navigate('/')
    }

    return (
        <div className="">
            <div className="flex justify-end m-5">
                <button onClick={gobackHandler} className="flex font-bold gap-2"><AiOutlineArrowLeft size={20} /> back</button>
            </div>
            <div className="m-10 mx-50 p-6 rounded-lg border-shadow">
                <h2 className="text-2xl font-bold mb-4">Add User Details</h2>
                {id && loader ? <Loader /> :
                    <Formik
                        initialValues={selectedUser || initialValues}
                        validationSchema={validationSchema}
                        enableReinitialize
                        onSubmit={(values, { }) => {
                            handleSubmit(values);
                        }}
                    >
                        {({ values, isSubmitting }) => (
                            <Form className="flex flex-col gap-4">
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label>Name</label>
                                        <Field name="name" className="border px-2 py-1 w-full rounded" />
                                        <ErrorMessage name="name" component="div" className="text-red-600 text-sm" />
                                    </div>

                                    <div>
                                        <label>Username</label>
                                        <Field name="username" className="border px-2 py-1 w-full rounded" />
                                        <ErrorMessage name="username" component="div" className="text-red-600 text-sm" />
                                    </div>

                                    <div>
                                        <label>Email</label>
                                        <Field name="email" type="email" className="border px-2 py-1 w-full rounded" />
                                        <ErrorMessage name="email" component="div" className="text-red-600 text-sm" />
                                    </div>

                                    <div>
                                        <label>Phone</label>
                                        <Field name="phone" className="border px-2 py-1 w-full rounded" />
                                        <ErrorMessage name="phone" component="div" className="text-red-600 text-sm" />
                                    </div>

                                    <div>
                                        <label>Website</label>
                                        <Field name="website" className="border px-2 py-1 w-full rounded" />
                                        <ErrorMessage name="website" component="div" className="text-red-600 text-sm" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-10">
                                    <div>
                                        <label>Skills</label>
                                        <FieldArray name="skills">
                                            {({ push, remove }) => (
                                                <div className="flex flex-col gap-2">
                                                    {values.skills.map((_, index) => (
                                                        <div key={index} className="flex gap-2 items-center">
                                                            <Field
                                                                name={`skills[${index}]`}
                                                                placeholder="Enter skill"
                                                                className="border px-2 py-1 rounded w-full"
                                                            />
                                                            <button type="button" onClick={() => remove(index)} className="text-red-600">
                                                                ✕
                                                            </button>
                                                        </div>
                                                    ))}
                                                    <button
                                                        type="button"
                                                        onClick={() => push("")}
                                                        className="text-blue-600 underline text-sm"
                                                    >
                                                        + Add Skill
                                                    </button>
                                                    <ErrorMessage name="skills" component="div" className="text-red-600 text-sm" />
                                                </div>
                                            )}
                                        </FieldArray>
                                    </div>
                                    <div>
                                        <label>Available Slots</label>
                                        <FieldArray name="availableSlots">
                                            {({ push, remove }) => (
                                                <div className="flex flex-col gap-2">
                                                    {values.availableSlots.map((_, index) => (
                                                        <div key={index} className="flex gap-2 items-center">
                                                            <Field
                                                                name={`availableSlots[${index}]`}
                                                                type="datetime-local"
                                                                className="border px-2 py-1 rounded w-full"
                                                            />
                                                            <button type="button" onClick={() => remove(index)} className="text-red-600">
                                                                ✕
                                                            </button>
                                                        </div>
                                                    ))}
                                                    <button
                                                        type="button"
                                                        onClick={() => push("")}
                                                        className="text-blue-600 underline text-sm"
                                                    >
                                                        + Add Slot
                                                    </button>
                                                    <ErrorMessage
                                                        name="availableSlots"
                                                        component="div"
                                                        className="text-red-600 text-sm"
                                                    />
                                                </div>
                                            )}
                                        </FieldArray>
                                    </div>
                                </div>
                                <div className="border-t pt-4">
                                    <h3 className="font-semibold mb-2">Address</h3>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div>
                                            <label>Street</label>
                                            <Field name="address.street" className="border px-2 py-1 w-full rounded" />
                                            <ErrorMessage name="address.street" component="div" className="text-red-600 text-sm" />
                                        </div>
                                        <div>
                                            <label>City</label>
                                            <Field name="address.city" className="border px-2 py-1 w-full rounded" />
                                            <ErrorMessage name="address.city" component="div" className="text-red-600 text-sm" />
                                        </div>
                                        <div>
                                            <label>Zipcode</label>
                                            <Field name="address.zipcode" className="border px-2 py-1 w-full rounded" />
                                            <ErrorMessage name="address.zipcode" component="div" className="text-red-600 text-sm" />
                                        </div>
                                    </div>
                                </div>

                                {/* Company Section */}
                                <div className="border-t pt-4">
                                    <h3 className="font-semibold mb-2">Company</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label>Company Name</label>
                                            <Field name="company.name" className="border px-2 py-1 w-full rounded" />
                                            <ErrorMessage name="company.name" component="div" className="text-red-600 text-sm" />
                                        </div>
                                        <div>
                                            <label>Role</label>
                                            <Field as="select" name="role" className="border px-2 py-1 w-full rounded">
                                                <option value="">Select Role</option>
                                                <option value="Admin">Admin</option>
                                                <option value="Editor">Editor</option>
                                                <option value="Viewer">Viewer</option>
                                            </Field>
                                            <ErrorMessage name="role" component="div" className="text-red-600 text-sm" />
                                        </div>
                                    </div>
                                </div>

                                {/* Active Checkbox */}
                                <div>
                                    <label className="flex gap-2 items-center">
                                        <Field type="checkbox" name="isActive" />
                                        Active User
                                    </label>
                                    <ErrorMessage name="isActive" component="div" className="text-red-600 text-sm" />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                >
                                    {id ? "Update User" : "Add User"}
                                </button>
                            </Form>
                        )}
                    </Formik>
                }

            </div>
        </div>
    );
};
