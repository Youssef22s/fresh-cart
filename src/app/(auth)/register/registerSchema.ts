import * as zod from "zod";

export const registerSchema = zod
  .object({
    name: zod
      .string("Invalid Name")
      .nonempty("Name is required")
      .min(3, "Name must be at least 3 characters")
      .max(20, "Name must be maximum 20 characters"),
    email: zod.email("Invalid Email Format").nonempty("Email is required"),
    password: zod
      .string()
      .nonempty("password is required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character"
      ),
    rePassword: zod
      .string()
      .nonempty("rePassword is required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character"
      ),
    phone: zod
      .string()
      .nonempty("phone is required")
      .regex(/01[0125][0-9]{8}/, "Invalid Phone Number"),
  })
  .refine((value) => value.rePassword === value.password, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export type RegisterObjectType = zod.infer<typeof registerSchema>;
