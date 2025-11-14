"use client";
import React, { useState } from "react";
import AuthWrapper from "../_components/auth-wrapper";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { CircleCheck, CircleX, EyeIcon, EyeOffIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import routesPath from "@/utils/routes";
import Link from "next/link";
import { useYupValidationResolver } from "@/utils/schema/yupValidator";
import { createPasswordSchema } from "@/utils/schema/create-password-schema";
const { OTP_VERIFICATION_ROUTE, RESET_PASSWORD } = routesPath;
import { IoIosCheckmarkCircle } from "react-icons/io";
import { GoXCircleFill } from "react-icons/go";
import PasswordRules from "./_components/password-rules";
import { useAuth } from "@/hooks/use-auth";

const { RESET_PASSWORD_SUCCESS } = routesPath;

interface CreatePasswordProps {
  repeatPassword: string;
  password: string;
}
const CreatePassword = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const code = searchParams.get("code");

  const { resetPassword, isLoadingResetPassword, isSuccessResetPassword } =
    useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { isSubmitting, isValid, errors },
  } = useForm({
    resolver: useYupValidationResolver(createPasswordSchema),
    mode: "onChange",
    defaultValues: {
      newPassword: "",
      repeatPassword: "",
    },
  });

  const newPassword = watch("newPassword") || "";
  const repeatPassword = watch("repeatPassword") || "";

  const onCreatePassword = (data: CreatePasswordProps) => {
    const submitData = {
      code: code,
      newPassword: data.repeatPassword,
    };
    resetPassword(submitData);
    router.push(RESET_PASSWORD_SUCCESS);
  };

  return (
    <AuthWrapper>
      <div className="w-80 mb-12">
        <h2 className="font-semibold text-3xl mb-3">Create new password</h2>
        <p className="font-medium text-muted-foreground">
          Kindly input a password that you would remember
        </p>
      </div>
      <form
        onSubmit={handleSubmit(onCreatePassword)}
        className="w-full md:w-[60%]"
      >
        <div className="mt-4 flex gap-x-7 gap-y-5">
          <div className="relative">
            <Input
              {...register("newPassword")}
              type={showNewPassword ? "text" : "password"}
              autoComplete={`off`}
              label="New Password"
              error={errors.newPassword?.message}
              showErrorMessage={false}
              labelClass="text-muted-foreground"
              className="rounded-[15px] h-12 w-64 border-[1px] border-border-two"
            />
            <div
              className={`absolute right-2 cursor-pointer bottom-3.5`}
              onClick={() => setShowNewPassword(!showNewPassword)}
            >
              {showNewPassword ? (
                <EyeOffIcon color="#7E7E7E" size={18} />
              ) : (
                <EyeIcon size={18} color="#7E7E7E" />
              )}
            </div>
          </div>
          <div className="relative">
            <Input
              {...register("repeatPassword")}
              type={showRepeatPassword ? "text" : "password"}
              autoComplete={`off`}
              label="Repeat Password"
              error={errors.repeatPassword?.message}
              showErrorMessage={false}
              labelClass="text-muted-foreground"
              className="rounded-[15px] h-12 w-64 border-[1px] border-border-two"
            />
            <div
              className={`absolute right-2 cursor-pointer bottom-3.5`}
              onClick={() => setShowRepeatPassword(!showRepeatPassword)}
            >
              {showRepeatPassword ? (
                <EyeOffIcon color="#7E7E7E" size={18} />
              ) : (
                <EyeIcon size={18} color="#7E7E7E" />
              )}
            </div>
          </div>
        </div>

        {/* Password Rules */}
        <PasswordRules
          newPassword={newPassword}
          repeatPassword={repeatPassword}
        />
        <div className="w-full grid justify-end mt-28">
          <Button
            className={"w-64 bg-primary rounded-[15px] py-6 text-white"}
            variant="outline"
            disabled={!isValid || isSubmitting}
            loading={isLoadingResetPassword}
            loadingText="Continue"
          >
            Continue
          </Button>
        </div>
      </form>
    </AuthWrapper>
  );
};

export default CreatePassword;
