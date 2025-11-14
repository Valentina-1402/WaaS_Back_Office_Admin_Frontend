import React from "react";
import { GoXCircleFill } from "react-icons/go";
import { IoIosCheckmarkCircle } from "react-icons/io";

interface PasswordRulesProps {
  newPassword: string;
  repeatPassword: string;
}

const PasswordRules = ({ newPassword, repeatPassword }: PasswordRulesProps) => {
  return (
    <div>
      <div className="mt-3 text-sm">
        <p className="font-medium text-[10px] text-muted-foreground">
          PASSWORD MUST CONTAIN:
        </p>
        <div className="flex flex-wrap gap-2 mt-1 text-xs">
          <span
            className={`flex items-center gap-1 ${
              newPassword.match(/[a-z]/) ? "text-green-600" : "text-red-500"
            }`}
          >
            {newPassword.match(/[a-z]/) ? (
              <IoIosCheckmarkCircle size={16} />
            ) : (
              <GoXCircleFill size={15} />
            )}{" "}
            One lowercase character
          </span>
          <span
            className={`flex items-center gap-1 ${
              newPassword.match(/[A-Z]/) ? "text-green-600" : "text-red-500"
            }`}
          >
            {newPassword.match(/[A-Z]/) ? (
              <IoIosCheckmarkCircle size={16} />
            ) : (
              <GoXCircleFill size={15} />
            )}{" "}
            One uppercase character
          </span>
          <span
            className={`flex items-center gap-1 ${
              newPassword.match(/[0-9]/) ? "text-green-600" : "text-red-500"
            }`}
          >
            {newPassword.match(/[0-9]/) ? (
              <IoIosCheckmarkCircle size={16} />
            ) : (
              <GoXCircleFill size={15} />
            )}{" "}
            One number
          </span>
          <span
            className={`flex items-center gap-1 ${
              newPassword.match(/[^A-Za-z0-9]/)
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {newPassword.match(/[^A-Za-z0-9]/) ? (
              <IoIosCheckmarkCircle size={16} />
            ) : (
              <GoXCircleFill size={15} />
            )}{" "}
            One special character
          </span>
          <span
            className={`flex items-center gap-1 ${
              newPassword.length >= 8 ? "text-green-600" : "text-red-500"
            }`}
          >
            {newPassword.length >= 8 ? (
              <IoIosCheckmarkCircle size={16} />
            ) : (
              <GoXCircleFill size={15} />
            )}{" "}
            8 characters minimum
          </span>
          <span
            className={`flex items-center gap-1 ${
              newPassword === repeatPassword && newPassword
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {newPassword === repeatPassword && newPassword ? (
              <IoIosCheckmarkCircle size={16} />
            ) : (
              <GoXCircleFill size={15} />
            )}{" "}
            Password match
          </span>
        </div>
      </div>
    </div>
  );
};

export default PasswordRules;
