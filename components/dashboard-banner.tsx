import Image from "next/image";
import dashboard_svg_waves from "@/app/assets/dashboard_svg_waves.svg";

interface DashboardBannerProps {
  headingText?: string;
  helperText?: string;
}
const DashboardBanner = ({ headingText, helperText }: DashboardBannerProps) => {
  return (
    <div className="bg-black h-40 rounded-t-[15px]">
      <div className="px-10 relative flex">
        <div className="py-11">
          <h2 className="text-white text-3xl font-semibold mb-3 relative z-50">
            {headingText}
          </h2>
          <p className="text-white text-sm z-50 relative">{helperText}</p>
        </div>
        <div className="absolute right-0">
          <Image src={dashboard_svg_waves} alt="waves" />
        </div>
      </div>
    </div>
  );
};

export default DashboardBanner;
