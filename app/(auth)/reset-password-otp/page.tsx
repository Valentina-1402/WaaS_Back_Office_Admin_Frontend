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
import { useRouter, useSearchParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { Separator } from "@/components/ui/separator";
import { useYupValidationResolver } from "@/utils/schema/yupValidator";
import { forgotPasswordSchema } from "@/utils/schema/forgot-password-schema";
import { otpSchema } from "@/utils/schema/reset-otp-schema";
const { CREATE_PASSWORD, RESET_PASSWORD } = routesPath;

interface OTPForm {
  otp: string[];
}

export default function ResetPasswordOtp() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isValid, errors },
  } = useForm<OTPForm>({
    resolver: useYupValidationResolver(otpSchema),
    defaultValues: { otp: ["", "", "", "", "", ""] },
  });

  const email = searchParams.get("email");
  const otp = watch("otp");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const formattedCode = otp.join("");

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

  const onSubmit = () => {
    router.push(`${CREATE_PASSWORD}?email=${email}&code=${formattedCode}`);
  };

  return (
    <AuthWrapper>
      <div className="w-80 mb-12">
        <h2 className="font-semibold text-3xl mb-3">Input OTP</h2>
        <p className="font-medium text-muted-foreground">
          An OTP has been sent to your email address ~{" "}
          <span className="font-bold text-black">{email}</span>{" "}
          <span className="text-primary underline">
            <Link href={RESET_PASSWORD}> Change email</Link>
          </span>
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
            <div className="flex items-center gap-3">
              {otp.map((digit, index) => (
                <>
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
                        className={`w-12 h-12 text-center text-lg border border-border-two rounded-[15px]`}
                        onChange={(e) => handleChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        inputMode="numeric"
                      />
                    )}
                  />
                  {index === 2 && <Separator className="w-10 h-1 bg-primary" />}
                </>
              ))}
            </div>
            <p>
              didn’t get OTP?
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
              disabled={!isValid}
            >
              Continue
            </Button>
          </div>
        </div>
      </form>
    </AuthWrapper>
  );
}
