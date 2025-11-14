"use client";
import routesPath from "@/utils/routes";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

const { ORGANIZATIONS_ROUTE } = routesPath;

const Page = () => {
  const router = useRouter();
  useEffect(() => {
    router.replace(ORGANIZATIONS_ROUTE);
  }, []);
  return <div></div>;
};

export default Page;
