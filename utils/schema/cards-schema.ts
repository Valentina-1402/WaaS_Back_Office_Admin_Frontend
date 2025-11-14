import * as Yup from "yup";

export const blockCardSchema = Yup.object().shape({
  //   blockReason: Yup.string().required("Email is required"),
  cardPan: Yup.string().required("Card PAN is required"),
});
