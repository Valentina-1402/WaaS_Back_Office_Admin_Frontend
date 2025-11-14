"use client";
import DashboardBanner from "@/components/dashboard-banner";
import { SetStateAction, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Dictionary } from "@/types/dictionary";
import { CustomTab } from "@/components/tab/custom-tab";
import OrganizationTab from "./_components/organization-tab";
import CustomerTab from "./_components/customer-tab";
import {
  PiBuildingsDuotone,
  PiUsersDuotone,
  PiUsersThreeDuotone,
} from "react-icons/pi";
import KycTab from "./_components/kyc-tab";
import { ProtectedRoute } from "@/components/protected-route";
import RouteGuard from "@/components/route-guard";
import { useGetLoggedInUser } from "@/hooks/use-auth";

const TABS: Dictionary = {
  organizations: "organizations",
  customers: "customers",
  kyc: "kyc",
};
const Organization = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const ui = searchParams.get("ui");

  const [tab, setTab] = useState<any>(ui || TABS.organizations);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isActivateModalOpen, setIsActivateModalOpen] = useState(false);
  const [isDeactivateModalOpen, setIsDeactivateModalOpen] = useState(false);

  const onTabChange = (value: SetStateAction<string>) => {
    setTab(value);
  };

  const setQuery = (ui: any) => {
    return router.replace(`?ui=${ui}`);
  };

  useEffect(() => {
    if (!ui) {
      router.push(`?ui=${TABS.organizations}`);
    }
  }, [ui]);

  const { user } = useGetLoggedInUser();

  return (
    <RouteGuard>
      <div>
        <DashboardBanner
          headingText={
            ui === "customers" ? "Customers overview" : "Organizations overview"
          }
          helperText="An overview of all wallets under your management."
        />
        <div className="px-4 md:px-10 my-8">
          <CustomTab
            tabs={[
              {
                id: 1,
                label: "Organizations",
                value: TABS.organizations,
                icon: <PiBuildingsDuotone size={20} />,
              },
              {
                id: 2,
                label: "Customers",
                value: TABS.customers,
                icon: <PiUsersDuotone size={20} />,
              },
              // {
              //   id: 3,
              //   label: "Kyc",
              //   value: TABS.kyc,
              //   icon: <PiUsersThreeDuotone size={20} />,
              // },
            ]}
            onTabChange={onTabChange}
            tab={tab}
            onClick={(item: any) => setQuery(item)}
            className="w-full grid-cols-2"
          />

          <div>
            {(ui === TABS.organizations || ui === null) && (
              <ProtectedRoute requiredModule="organizations">
                <OrganizationTab
                  isModalOpen={isModalOpen}
                  setIsModalOpen={setIsModalOpen}
                />
              </ProtectedRoute>
            )}
            {ui === TABS.customers && (
              <ProtectedRoute requiredModule="customers">
                <CustomerTab
                  isActivateModalOpen={isActivateModalOpen}
                  setIsActivateModalOpen={setIsActivateModalOpen}
                  isDeactivateModalOpen={isDeactivateModalOpen}
                  setIsDeactivateModalOpen={setIsDeactivateModalOpen}
                />
              </ProtectedRoute>
            )}
            {ui === TABS.kyc && (
              <ProtectedRoute requiredModule="customers">
                {/* <KycTab
                  isModalOpen={isModalOpen}
                  setIsModalOpen={setIsModalOpen}
                /> */}
                <div></div>
              </ProtectedRoute>
            )}
          </div>
        </div>
      </div>
    </RouteGuard>
  );
};

export default Organization;
