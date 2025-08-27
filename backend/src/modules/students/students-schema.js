const { z } = require("zod");

const StudentFilterSchema = z.object({
    query: z.object({
        name: z.string().optional(),
        className: z.string().optional(),
        section: z.string().optional(),
        roll: z.string().optional(),
    })
});

const BaseStudentBodySchema = z.object({
    name: z.string().min(1, "Name is required"),
    gender: z.string().min(1, "Gender is required"),
    dob: z.string().min(1, "Date of birth is required"),
    phone: z.string().min(1, "Phone is required"),
    email: z.string().min(1, "Email is required"),

    class: z.string().min(1, "Class is required"),
    section: z.string().optional(),
    roll: z.string().min(1, "Roll is required"),
    admissionDate: z.string().min(1, "Admission date is required"),

    currentAddress: z.string().min(1, "Current address is required"),
    permanentAddress: z.string().min(1, "Permanent address is required"),

    fatherName: z.string().min(1, "Father name is required"),
    fatherPhone: z.string().optional(),
    motherName: z.string().optional(),
    motherPhone: z.string().optional(),
    guardianName: z.string().min(1, "Guardian name is required"),
    guardianPhone: z.string().min(1, "Guardian phone is required"),
    relationOfGuardian: z.string().min(1, "Relation of guardian is required"),

    systemAccess: z.boolean()
});

const AddStudentSchema = z.object({
    body: BaseStudentBodySchema
});

const UpdateStudentSchema = z.object({
    params: z.object({ id: z.string().regex(/^\d+$/, "Invalid id") }),
    body: BaseStudentBodySchema
});

const GetStudentDetailSchema = z.object({
    params: z.object({ id: z.string().regex(/^\d+$/, "Invalid id") })
});

const ReviewStudentStatusSchema = z.object({
    params: z.object({ id: z.string().regex(/^\d+$/, "Invalid id") }),
    body: z.object({ status: z.boolean() })
});

module.exports = {
    StudentFilterSchema,
    AddStudentSchema,
    UpdateStudentSchema,
    GetStudentDetailSchema,
    ReviewStudentStatusSchema
};


