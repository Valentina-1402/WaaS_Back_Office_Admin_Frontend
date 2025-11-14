"use client";
import React, { useEffect, useState } from "react";
import AuthWrapper from "../_components/auth-wrapper";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import routesPath from "@/utils/routes";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { useYupValidationResolver } from "@/utils/schema/yupValidator";
import { forgotPasswordSchema } from "@/utils/schema/forgot-password-schema";
const { OTP_VERIFICATION_ROUTE, RESET_PASSWORD_OTP } = routesPath;

// Define the type for form data
type ForgotPasswordFormData = {
  email: string;
};

const ResetPassword = () => {
  const router = useRouter();

  const { forgotPassword, isLoadingForgot, isSuccessForgot } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, isValid, errors },
    watch,
  } = useForm<ForgotPasswordFormData>({
    resolver: useYupValidationResolver(forgotPasswordSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
    },
  });

  const emailWatch = watch().email;
  const onResetPassword = (data: ForgotPasswordFormData) => {
    // const submit = { emails: data?.email };
    try {
      forgotPassword(data);
    } catch (err) {}
  };

  useEffect(() => {
    if (isSuccessForgot) {
      router.push(`${RESET_PASSWORD_OTP}?email=${emailWatch}`);
    }
  }, [isSuccessForgot]);

  return (
    <AuthWrapper>
      <div className="w-80 mb-12">
        <h2 className="font-semibold text-3xl mb-3">Reset your password</h2>
        <p className="font-medium text-muted-foreground">
          Input the correct credentials to get into your account
        </p>
      </div>
      <form
        onSubmit={handleSubmit(onResetPassword)}
        className="w-full md:w-[60%]"
      >
        <div className="mt-4 flex gap-x-7 gap-y-5">
          <Input
            {...register("email")}
            name="email"
            label="Work Email Address"
            error={errors.email?.message}
            labelClass="text-muted-foreground"
            className="rounded-[15px] h-12 w-64 border-[1px] border-border-two"
          />
        </div>

        <div className="w-full grid justify-end mt-28">
          <Button
            className={"w-64 bg-primary rounded-[15px] py-6 text-white"}
            variant="outline"
            disabled={!isValid || isSubmitting}
            loading={isLoadingForgot}
            loadingText="Continue"
          >
            Continue
          </Button>
        </div>
      </form>
    </AuthWrapper>
  );
};

export default ResetPassword;
