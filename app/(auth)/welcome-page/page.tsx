import React from "react";
import AuthWrapper from "../_components/auth-wrapper";
import WelcomeIcon from "@/app/assets/svgs/WelcomeIcon";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import routesPath from "@/utils/routes";
const { DASHBOARD_ROUTE } = routesPath;

const WelcomePage = () => {
  return (
    <AuthWrapper>
      <div className="w-[60%] flex flex-col items-center justify-center">
        <WelcomeIcon />
        <h2 className="text-center text-3xl font-semibold mt-10 mb-20">
          Welcome to Embedley <br /> wallet
        </h2>
        <Link href={DASHBOARD_ROUTE} className="w-full">
          <Button
            className={"w-full bg-primary rounded-[15px] py-6 text-white"}
            variant="outline"
          >
            Go to Dashboard
          </Button>
        </Link>
      </div>
    </AuthWrapper>
  );
};

export default WelcomePage;
