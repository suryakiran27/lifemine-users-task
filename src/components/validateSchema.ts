import * as Yup from "yup";

export const validationSchema = Yup.object({
    name: Yup.string().min(3).max(50).required("Name is required"),
    username: Yup.string().min(3).max(20).required("Username is required"),
    email: Yup.string().email("Invalid email").max(100).required("Email is required"),
    phone: Yup.string()
        .max(20)
        .matches(/^\+?[0-9\s\-()]*$/, "Invalid phone format")
        .required("Phone is required"),
    website: Yup.string().url("Invalid URL").max(100).required("Website is required"),
    skills: Yup.array()
        .of(
            Yup.string()
                .min(2, "Skill must be at least 2 chars")
                .max(10, "Skill must be at most 10 chars")
                .required("Skill required")
        )
        .min(1, "At least one skill is required"),
    availableSlots: Yup.array()
        .of(
            Yup.string()
                .required("Date required")
                .test("future-date", "Date must be in the future", (value) => {
                    return value ? new Date(value) > new Date() : false;
                })
        )
        .min(1, "At least one available slot is required"),
    isActive: Yup.boolean().oneOf([true], "You must mark user as active"),
    address: Yup.object({
        street: Yup.string().min(5).max(100).required("Street required"),
        city: Yup.string().min(2).max(50).required("City required"),
        zipcode: Yup.string()
            .matches(/^\d{5,10}$/, "Zipcode must be 5–10 digits")
            .required("Zipcode required"),
    }),
    company: Yup.object({
        name: Yup.string().min(2).max(100).required("Company name required"),
    }),
    role: Yup.mixed().oneOf(["Admin", "Editor", "Viewer"]).required("Role required"),
});