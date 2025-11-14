import building from "@/app/assets/buildings.svg";
import buildings_2 from "@/app/assets/buildings_2.svg";
import bucket from "@/app/assets/bucket.svg";
import envelop from "@/app/assets/envelope.svg";
import globe from "@/app/assets/globe.svg";
import phone from "@/app/assets/phone.svg";
import map_pin from "@/app/assets/map_pin.svg";
import Image from "next/image";
import { Oval } from "react-loader-spinner";

interface CompanyInformationProps {
  companyName: string;
  registrationNumber: string;
  websiteUrl: string;
  email: string;
  phoneNumber: string;
  industry: string;
  address: string;
  loading?: boolean;
}

const OrganizationOverviewDetails = ({
  companyName,
  registrationNumber,
  websiteUrl,
  email,
  phoneNumber,
  industry,
  address,
  loading,
}: CompanyInformationProps) => {
  return (
    <>
      {loading ? (
        <Oval
          height={60}
          width={60}
          color={"hsl(var(--primary))"}
          wrapperStyle={{}}
          visible={true}
          ariaLabel="oval-loading"
          secondaryColor={"hsl(var(--muted-foreground))"}
          strokeWidth={2}
          strokeWidthSecondary={2}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12">
          {/* Company Name */}
          <div className="flex">
            <div className="mr-3 mt-0.5">
              <div className="w-12 h-12 rounded-[15px] bg-secondary-foreground flex items-center justify-center">
                <Image src={building} alt="building" />
              </div>
            </div>
            <div>
              <p className="text-primary-text font-medium text-sm mb-1">
                Company name
              </p>
              <p className="font-semibold">{companyName}</p>
            </div>
          </div>
          {/* Website URL */}
          <div className="flex">
            <div className="mr-3 mt-0.5">
              <div className="w-12 h-12 rounded-[15px] bg-secondary-foreground flex items-center justify-center">
                <Image src={map_pin} alt="building" />
              </div>
            </div>
            <div>
              <p className="text-primary-text font-medium text-sm mb-1">
                Company address
              </p>
              <p className="font-semibold">{address}</p>
            </div>
          </div>

          {/* Email Address */}
          <div className="flex">
            <div className="mr-3 mt-0.5">
              <div className="w-12 h-12 rounded-[15px] bg-secondary-foreground flex items-center justify-center">
                <Image src={envelop} alt="building" />
              </div>
            </div>
            <div>
              <p className="text-primary-text font-medium text-sm mb-1">
                Email address
              </p>
              <p className="font-semibold">{email}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default OrganizationOverviewDetails;
