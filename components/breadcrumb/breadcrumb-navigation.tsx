"use client";

import { IoArrowBackCircleOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface BreadcrumbNavigationProps {
  paths: {
    label: string | null;
    href: string;
    isCurrent?: boolean;
  }[];
  onBack?: () => void;
}

export function BreadcrumbNavigation({
  paths,
  onBack,
}: BreadcrumbNavigationProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <div className="flex items-center gap-4 py-3 text-sm">
      <button
        onClick={handleBack}
        className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
      >
        <div className="flex items-center justify-center w-5 h-5 rounded-full bg-muted">
          <IoArrowBackCircleOutline className="h-4 w-4" />
        </div>
        <span>Back</span>
      </button>

      <div className="flex items-center gap-1.5">
        {paths.map((path, index) => {
          const isLast = index === paths.length - 1;
          const isCurrent = path.isCurrent || isLast;

          return (
            <div key={path.href} className="flex items-center">
              {index > 0 && (
                <span className="mx-1.5 text-muted-foreground">/</span>
              )}
              {isCurrent ? (
                <span className="text-primary-text font-medium text-xs">
                  {path.label}
                </span>
              ) : (
                <Link
                  href={path.href}
                  className="text-[#1282A2] text-xs hover:underline"
                >
                  {path.label}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
