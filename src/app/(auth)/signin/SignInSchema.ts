import * as zod from "zod";

export const SignInSchema = zod
  .object({

    email: zod.email("Invalid Email Format").nonempty("Email is required"),
    password: zod
      .string()
      .nonempty("password is required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character"
      ),
  })

export type SignInObjectType = zod.infer<typeof SignInSchema>;
