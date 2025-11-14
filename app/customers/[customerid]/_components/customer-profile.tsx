import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";
import avatar from "@/app/assets/avatar.svg";
import ng_flag from "@/app/assets/ng_flag.svg";
import us_flag from "@/app/assets/us_flag.svg";
import cad_flag from "@/app/assets/cad_flag.svg";
import gbp_flag from "@/app/assets/gbp_flag.svg";
import cpy_flag from "@/app/assets/cpy_flag.svg";
import { useState } from "react";

interface CustomerDataProps {
  customerName?: string;
  email?: string;
  phone?: string;
  bvn?: string;
  userId?: string;
  website: string;
}
interface CustomerProfileProps {
  onEditClick?: () => void;
  data: CustomerDataProps;
}
export default function CustomerProfile({
  onEditClick,
  data,
}: CustomerProfileProps) {
  return (
    <div className="">
      <div className="flex justify-between">
        <div className="mt-6 flex gap-x-10">
          <div className="rounded-lg overflow-hidden w-[88px] h-[88px] flex-shrink-0">
            <Image
              src={avatar}
              width={88}
              height={88}
              alt="Customer avatar"
              className="object-cover"
            />
          </div>

          <div className="flex-1 space-y-7">
            <h2 className="text-lg font-medium">Customer profile</h2>

            <ProfileItem label="Customer name" value={data?.customerName} />

            <ProfileItem
              label="User ID"
              value={data?.userId}
              suffix={<Copy className="w-4 h-4 text-gray-400 cursor-pointer" />}
            />

            <ProfileItem label="Email" value={data?.email} />

            <ProfileItem label="Phone" value={data?.phone} />

            <ProfileItem
              label="Bank Verification Number (BVN)"
              value={data?.bvn}
            />

            <ProfileItem label="Website" value={data?.website} />

            <div className="grid grid-cols-[300px_1fr] items-start">
              <span className="text-gray-500">Currencies</span>
              {/* <div className="flex flex-wrap gap-3">
                <CurrencyFlag
                  flag={<Image src={us_flag} alt="us flag" />}
                  code="USD"
                />
                <CurrencyFlag
                  flag={<Image src={ng_flag} alt="ngn flag" />}
                  code="NGN"
                />
                <CurrencyFlag
                  flag={<Image src={cad_flag} alt="cad flag" />}
                  code="CAD"
                />
                <CurrencyFlag
                  flag={<Image src={cpy_flag} alt="cpy flag" />}
                  code="CPY"
                />
                <CurrencyFlag
                  flag={<Image src={gbp_flag} alt="gbp flag" />}
                  code="GBP"
                />
              </div> */}
            </div>
          </div>
        </div>
        {/* <div className="flex justify-between items-start">
          <Button
            variant="outline"
            className="rounded-[15px] text-sm font-normal h-9 px-5 py-4"
            onClick={onEditClick}
          >
            Edit wallet
          </Button>
        </div> */}
      </div>

      <div className="border-t border-gray-100 mt-8"></div>
    </div>
  );
}

interface ProfileItemProps {
  label: string;
  value: string | React.ReactNode;
  suffix?: string | null | React.ReactNode;
}

function ProfileItem({ label, value, suffix = null }: ProfileItemProps) {
  return (
    <div className="grid grid-cols-[300px_1fr] items-center">
      <span className="text-gray-500">{label}</span>
      <div className="flex items-center gap-2">
        {typeof value === "string" ? <span>{value}</span> : value}
        {suffix}
      </div>
    </div>
  );
}

interface CurrencyFlagProps {
  flag?: string | React.ReactNode;
  code?: string;
}

function CurrencyFlag({ flag, code }: CurrencyFlagProps) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center text-sm">
        {flag}
      </div>
      <span className="text-xs font-medium">{code}</span>
    </div>
  );
}
