"use client";
import React, { useState } from "react";
import AuthWrapper from "../_components/auth-wrapper";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import routesPath from "@/utils/routes";
import Link from "next/link";
const { OTP_VERIFICATION_ROUTE, RESET_PASSWORD } = routesPath;

const CompleteProfile = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, isValid, errors },
  } = useForm({
    // resolver: useYupValidationResolver(signupSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      firstName: "",
      lastName: "",
      phone: "",
    },
  });

  const onSignin = () => {
    router.push(OTP_VERIFICATION_ROUTE);
  };

  return (
    <AuthWrapper>
      <div className="w-80 mb-10">
        <p className="font-medium text-muted-foreground mb-6">
          Welcome, <span className="font-bold">Damilola@email.com</span>
        </p>
        <h2 className="font-semibold text-3xl mb-3">Complete profile set up</h2>
        <p className="font-medium text-muted-foreground">
          Input the correct credentials to get into your account
        </p>
      </div>
      <form onSubmit={handleSubmit(onSignin)} className="w-full md:w-[60%]">
        <div className="mt-4 flex gap-x-7 gap-y-5">
          <Input
            {...register("firstName")}
            name="firstName"
            label="First Name"
            autoComplete={`off`}
            error={errors.firstName?.message}
            labelClass="text-muted-foreground"
            className="rounded-[15px] h-12 w-64 border-[1px] border-border-two"
          />

          <div className="relative">
            <Input
              {...register("lastName")}
              autoComplete={`off`}
              label="Last Name"
              error={errors.lastName?.message}
              labelClass="text-muted-foreground"
              className="rounded-[15px] h-12 w-64 border-[1px] border-border-two"
            />
          </div>
        </div>
        <div className="mt-4 flex gap-x-7 gap-y-5">
          <Input
            {...register("phone")}
            name="phone"
            label="Mobile Number"
            autoComplete={`off`}
            error={errors.phone?.message}
            labelClass="text-muted-foreground"
            className="rounded-[15px] h-12 w-64 border-[1px] border-border-two"
          />
        </div>
        <div className="mt-4 flex gap-x-7 gap-y-5">
          <Input
            {...register("email")}
            name="email"
            title={"Email"}
            label="Email Address"
            autoComplete={`off`}
            error={errors.email?.message}
            labelClass="text-muted-foreground"
            className="rounded-[15px] h-12 w-64 border-[1px] border-border-two"
          />

          <div className="relative">
            <Input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              autoComplete={`off`}
              label="Password"
              error={errors.password?.message}
              labelClass="text-muted-foreground"
              className="rounded-[15px] h-12 w-64 border-[1px] border-border-two"
            />
            <div
              className={`absolute right-2 cursor-pointer ${
                errors.password?.message ? "bottom-7" : "bottom-3.5"
              }`}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOffIcon color="#7E7E7E" size={18} />
              ) : (
                <EyeIcon size={18} color="#7E7E7E" />
              )}
            </div>
          </div>
        </div>
        <div className="w-full flex justify-end mt-2">
          <Link href={RESET_PASSWORD} className="text-primary">
            Forgot Password?
          </Link>
        </div>
        <div className="w-full grid justify-end mt-28">
          <Button
            className={"w-64 bg-primary rounded-[15px] py-6 text-white"}
            variant="outline"
            // onClick={() => router.push(`/${LOGIN_LINK}`)}
          >
            Continue
          </Button>
        </div>
      </form>
    </AuthWrapper>
  );
};

export default CompleteProfile;
