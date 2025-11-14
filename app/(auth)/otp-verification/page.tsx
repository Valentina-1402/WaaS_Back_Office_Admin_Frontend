"use client";

import { SetStateAction, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import AuthWrapper from "../_components/auth-wrapper";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import routesPath from "@/utils/routes";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { useAuth } from "@/hooks/use-auth";
import { otpSchema } from "@/utils/schema/otp-verification-schema";
import { useYupValidationResolver } from "@/utils/schema/yupValidator";
const { WELCOME_PAGE } = routesPath;

interface OTPForm {
  otp: string[];
}

export default function OTPVerification() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isSubmitting, isValid, errors },
  } = useForm<OTPForm>({
    resolver: useYupValidationResolver(otpSchema),
    defaultValues: { otp: ["", "", "", "", "", ""] },
  });

  const otp = watch("otp");
  const { verifyOtp, isVerifying, isErrorVerifyOtp } = useAuth();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (!/^[0-9]?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setValue("otp", newOtp, { shouldValidate: true });

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const onSubmit = (data: OTPForm) => {
    const otpStrings = data.otp.join("");
    verifyOtp({ mfaCode: otpStrings });
  };

  return (
    <AuthWrapper>
      <div className="w-80 mb-12">
        <h2 className="font-semibold text-3xl mb-3">OTP Verification</h2>
        <p className="font-medium text-muted-foreground">
          Open your authenticator app to view your authentication code
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="">
        <div className="flex flex-col gap-4 w-full md:w-[60%]">
          <div className="w-[22rem]">
            <div className="flex justify-between items-center">
              <p className="text-muted-foreground font-medium">Input Code</p>
              <p className="text-[10px] text-muted-foreground">
                Code expires in <span className="font-bold">30sec</span>
              </p>
            </div>
            <div className="flex gap-3">
              {otp.map((digit, index) => (
                <Controller
                  key={index}
                  name={`otp.${index}` as const}
                  control={control}
                  render={({ field }) => (
                    <Input
                      key={index}
                      type="text"
                      value={digit}
                      maxLength={1}
                      ref={(el) => {
                        inputRefs.current[index] = el;
                      }}
                      className={`w-12 h-12 text-center text-lg border rounded-[15px] ${
                        isErrorVerifyOtp
                          ? "border-[#E18796] border-[2px]"
                          : "border-border-two"
                      }`}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      inputMode="numeric"
                    />
                  )}
                />
              ))}
            </div>
            <p className="font-sm">
              {isErrorVerifyOtp ? (
                <span className="text-red-500"> Wrong OTP inputed?</span>
              ) : (
                "Didn’t get OTP?"
              )}
              <span>
                <Link href={"#/"} className="text-primary">
                  {" "}
                  Request again
                </Link>
              </span>
            </p>
          </div>
          <div className="w-full grid justify-end mt-28">
            <Button
              className={"w-64 bg-primary rounded-[15px] py-6 text-white"}
              variant="outline"
              loading={isVerifying}
              loadingText="Sign in"
              disabled={!isValid || isSubmitting}
            >
              Sign in
            </Button>
          </div>
        </div>
      </form>
    </AuthWrapper>
  );
}
