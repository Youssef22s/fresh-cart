"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { UserPlus } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import {
  RegisterObjectType,
  registerSchema,
} from "@/app/(auth)/register/registerSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError } from "@/components/ui/field";
import { toast } from "sonner";
import { registerAction } from "./register.actions";
import { useRouter } from "next/navigation";

export function RegisterForm() {

  const router = useRouter()

  const { handleSubmit, control } = useForm<RegisterObjectType>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
  });

  async function mySubmit(data: RegisterObjectType) {
    const finalRes = await registerAction(data);

    if (finalRes === true) {
      toast.success("Registration succeeded", {
        position: "bottom-right",
      });
      setTimeout(() => {
        router.replace("/")
      }, 1500);
    } else {
      toast.error(`Registration failed: ${finalRes.message}`, {
        position: "bottom-right",
      });
    }
  }

  return (
    <Card className="w-full p-8 shadow-lg rounded-2xl">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Create Your Account
        </h2>
        <p className="text-gray-500 text-sm">
          Start your fresh journey with us today
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <Button
          variant="outline"
          className="w-full font-normal text-gray-700 h-11 border-gray-200"
        >
          {/* Custom Google SVG for accuracy */}
          <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Google
        </Button>
        <Button
          variant="outline"
          className="w-full font-normal text-gray-700 h-11 border-gray-200"
        >
          <svg className="w-4 h-4 mr-2" fill="#1877F2" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          Facebook
        </Button>
      </div>

      <div className="relative flex items-center mb-6">
        <div className="grow border-t border-gray-200"></div>
        <span className="shrink-0 mx-4 text-gray-400 text-sm bg-white">or</span>
        <div className="grow border-t border-gray-200"></div>
      </div>

      <form onSubmit={handleSubmit(mySubmit)} className="space-y-4">
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <div className="space-y-1.5">
              <Field data-invalid={fieldState.invalid}>
                <Label htmlFor="name" className="text-slate-700 font-medium text-sm">
                  Name*
                </Label>
              </Field>

              <Input
                {...field}
                id="name"
                placeholder="Ali"
                aria-invalid={fieldState.invalid}
                className="h-12  rounded-xl placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-green-600"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </div>
          )}
        />

        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <div className="space-y-1.5">
              <Field data-invalid={fieldState.invalid}>
                <Label htmlFor="email" className="text-slate-700 font-medium text-sm">
                  Email*
                </Label>
              </Field>
              <Input
                {...field}
                id="email"
                type="email"
                placeholder="ali@example.com"
                aria-invalid={fieldState.invalid}
                className="h-12  rounded-xl placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-green-600"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </div>
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <div className="space-y-1.5">
              <Field data-invalid={fieldState.invalid}>
                <Label htmlFor="password" className="text-slate-700 font-medium text-sm">
                  Password*
                </Label>
              </Field>
              <Input
                {...field}
                id="password"
                type="password"
                placeholder="create a strong password"
                aria-invalid={fieldState.invalid}
                className="h-12  rounded-xl placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-green-600"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </div>
          )}
        />

        <Controller
          name="rePassword"
          control={control}
          render={({ field, fieldState }) => (
            <div className="space-y-1.5">
              <Field data-invalid={fieldState.invalid}>
                <Label htmlFor="rePassword" className="text-slate-700 font-medium text-sm">
                  Confirm Password*
                </Label>
              </Field>
              <Input
                {...field}
                id="rePassword"
                type="password"
                placeholder="confirm your password"
                aria-invalid={fieldState.invalid}
                className="h-12  rounded-xl placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-green-600"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </div>
          )}
        />

        <Controller
          name="phone"
          control={control}
          render={({ field, fieldState }) => (
            <div className="space-y-1.5">
              <Field data-invalid={fieldState.invalid}>
                <Label htmlFor="phone" className="text-slate-700 font-medium text-sm">
                  Phone Number*
                </Label>
              </Field>
              <Input
                {...field}
                id="phone"
                type="tel"
                placeholder="+1 234 567 8900"
                aria-invalid={fieldState.invalid}
                className="h-12  rounded-xl placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-green-600"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </div>
          )}
        />

        {/* <div className="flex items-start space-x-2 pt-2 pb-2">
          <Checkbox id="terms" className="border-gray-300 mt-1" />
          <Label
            htmlFor="terms"
            className="text-sm text-gray-600 font-normal leading-relaxed"
          >
            I agree to the{" "}
            <a href="#" className="text-[#4b9e57] hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-[#4b9e57] hover:underline">
              Privacy Policy
            </a>{" "}
            *
          </Label>
        </div> */}

        <Button
          type="submit"
          className="w-full h-11 bg-green-600 hover:bg-green-700 text-white rounded-md text-base"
        >
          <UserPlus className="w-4 h-4 mr-2" />
          Create My Account
        </Button>

        <div className="text-center pt-4">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <a href="#" className="text-green-600 hover:underline font-medium">
              Sign In
            </a>
          </p>
        </div>
      </form>
    </Card>
  );
}
