"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { Mail, Lock, Eye, EyeOff, Users, Star } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError } from "@/components/ui/field";
import { SignInObjectType, SignInSchema } from "./SignInSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInAction } from "./signin.actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { handleSubmit, control } = useForm<SignInObjectType>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function mySubmit(data: SignInObjectType) {
    // <<<<< MANUAL SIGN IN HANDLING >>>>>
    // const finalRes = await signInAction(data);

    // if (finalRes === true) {
    //   toast.success("Welcome back! You’ve signed in successfully.", {
    //     position: "bottom-right",
    //   });
    //   setTimeout(() => {
    //     router.replace("/");
    //   }, 1500);
    // } else {
    //   toast.error(`Sign-in failed. Please try again: ${finalRes.message}`, {
    //     position: "bottom-right",
    //   });
    // }

    // <<<<< NEXTAUTH SIGN IN HANDLING >>>>>
    const res = await signIn("credentials", { redirect: false, ...data });
    if (res?.ok) {
      toast.success("Welcome back! You’ve signed in successfully.", {
        position: "bottom-right",
      });
      setTimeout(() => {
        router.replace("/");
        router.refresh();   
      });
    } else {      
      toast.error(`Sign-in failed. Please try again: ${res?.error}`, {
        position: "bottom-right",
      });
    }
  }

  return (
    <Card className="w-full max-w-150 p-8 md:p-10 shadow-lg shadow-gray-100/50 border-gray-100 rounded-3xl">
      {/* Logo & Header */}
      <div className="text-center mb-8">
        <div className="flex justify-center items-center mb-4 text-2xl font-bold tracking-tight">
          <span className="text-[#1ea952]">Fresh</span>
          <span className="text-slate-800">Cart</span>
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Welcome Back!
        </h2>
        <p className="text-gray-500 text-sm">
          Sign in to continue your fresh shopping experience
        </p>
      </div>

      {/* Social Logins */}
      <div className="space-y-3 mb-6">
        <Button
          variant="outline"
          className="w-full font-normal text-gray-700 h-12 border-gray-200 rounded-xl"
        >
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
          Continue with Google
        </Button>
        <Button
          variant="outline"
          className="w-full font-normal text-gray-700 h-12 border-gray-200 rounded-xl"
        >
          <svg className="w-4 h-4 mr-2" fill="#1877F2" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          Continue with Facebook
        </Button>
      </div>

      {/* Divider */}
      <div className="relative flex items-center mb-6">
        <div className="grow border-t border-gray-100"></div>
        <span className="shrink-0 mx-4 text-gray-400 text-xs tracking-wider uppercase bg-white">
          Or continue with email
        </span>
        <div className="grow border-t border-gray-100"></div>
      </div>

      {/* Form Fields */}
      <form onSubmit={handleSubmit(mySubmit)} className="space-y-5">
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <div className="space-y-2">
              <Field data-invalid={fieldState.invalid}>
                <Label
                  htmlFor="email"
                  className="text-slate-700 font-medium text-sm"
                >
                  Email Address
                </Label>
              </Field>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  {...field}
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="h-12 pl-10 rounded-xl placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-green-600"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </div>
            </div>
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Field data-invalid={fieldState.invalid}>
                  <Label
                    htmlFor="password"
                    className="text-slate-700 font-medium text-sm"
                  >
                    Password
                  </Label>
                </Field>
                <a
                  href="#"
                  className="text-sm font-medium text-[#1ea952] hover:underline whitespace-nowrap"
                >
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  {...field}
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="h-12 pl-10 rounded-xl placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-green-600"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </div>
          )}
        />

        <div className="flex items-center space-x-2 pt-1 pb-1">
          <Checkbox
            id="keep-signed-in"
            className="border-gray-300 rounded-xs"
          />
          <Label
            htmlFor="keep-signed-in"
            className="text-sm text-gray-600 font-normal cursor-pointer"
          >
            Keep me signed in
          </Label>
        </div>

        <Button
          type="submit"
          className="w-full h-12 bg-[#1ea952] hover:bg-[#198f45] text-white rounded-xl text-base font-medium transition-colors"
        >
          Sign In
        </Button>

        <div className="text-center pt-2">
          <p className="text-sm text-gray-600">
            New to FreshCart?{" "}
            <a
              href="/register"
              className="text-[#1ea952] hover:underline font-semibold"
            >
              Create an account
            </a>
          </p>
        </div>
      </form>

      {/* Trust Badges Footer */}
      <div className="flex justify-center items-center gap-6 mt-10 text-[11px] text-gray-500 font-medium">
        <div className="flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5" />
          <span>SSL Secured</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5" />
          <span>50K+ Users</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Star className="w-3.5 h-3.5" />
          <span>4.9 Rating</span>
        </div>
      </div>
    </Card>
  );
}
