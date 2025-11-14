import React from "react";
import AuthWrapper from "../_components/auth-wrapper";
import WelcomeIcon from "@/app/assets/svgs/WelcomeIcon";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import routesPath from "@/utils/routes";

const { SIGNIN_ROUTE } = routesPath;

const ResetPasswordSuccess = () => {
  return (
    <AuthWrapper>
      <div className="w-[60%] flex flex-col items-center justify-center">
        <WelcomeIcon />
        <div className="mt-10 mb-20">
          <h2 className="text-center text-3xl font-semibold mb-3">
            Your password has been successfully reset
          </h2>
          <p className="text-muted-foreground font-medium text-center">
            You can now log into your account using your new password
          </p>
        </div>
        <Button
          className={"w-full bg-primary rounded-[15px] py-6 text-white"}
          variant="outline"
        >
          <Link href={SIGNIN_ROUTE}>Go to log in</Link>
        </Button>
      </div>
    </AuthWrapper>
  );
};

export default ResetPasswordSuccess;
