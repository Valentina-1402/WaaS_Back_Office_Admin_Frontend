import * as Yup from "yup";

export const otpSchema = Yup.object().shape({
  otp: Yup.array()
    .of(
      Yup.string()
        .required("Each OTP digit is required")
        .min(1, "Cannot be empty")
    ) // Ensures no empty strings
    .length(6, "OTP must be exactly 6 digits") // Ensures exactly 6 items
    .required("OTP is required"), // Ensures the array itself exists
});
