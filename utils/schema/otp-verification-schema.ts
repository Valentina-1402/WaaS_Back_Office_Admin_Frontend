import * as Yup from "yup";

export const otpSchema = Yup.object().shape({
  otp: Yup.array()
    .of(
      Yup.string()
        .matches(/^[0-9]$/, "Must be a single digit")
        .required("OTP is required")
    )
    .length(6, "OTP must be exactly 6 digits"),
});
