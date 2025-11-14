"use client";
import routesPath from "@/utils/routes";
import Image from "next/image";
import auth_notes from "@/app/assets/auth_notes_left.svg";
import auth_icon from "@/app/assets/auth_icon.svg";

const AuthWrapper = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">
      {/* Left side with purple background and text - fixed, doesn't scroll */}
      <div
        className="hidden md:block md:w-[30%] bg-[#f5f1ff] fixed top-0 bottom-0 left-0"
        style={{
          backgroundImage: `url("auth_icon.svg")`,
          backgroundPosition: "center 110%",
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
        }}
      >
        <div className="p-10 h-full flex flex-col relative">
          <div className="mt-32">
            <h2 className=" text-4xl font-extrabold leading-tight">
              Your reliable and dependable <br /> wallets partner
            </h2>
          </div>
        </div>
      </div>
      {/* Right side with sign in form - can scroll if needed */}
      <div className="w-full md:w-2/3 md:ml-[33.333333%] h-screen overflow-y-auto">
        <div className="px-4 md:pl-32 pt-48">{children}</div>
      </div>
    </div>
  );
};

export default AuthWrapper;
