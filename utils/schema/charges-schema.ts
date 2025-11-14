import * as Yup from "yup";

export const addChargesFixedSchema = Yup.object().shape({
  chargeTypeId: Yup.string().required("Charge Type is required"),
  name: Yup.string().required("Name is required"),
  amount: Yup.number().typeError("Amount must be a valid number"),
});

export const addChargesCapSchema = Yup.object().shape({
  chargeTypeId: Yup.string().required("Charge Type is required"),
  name: Yup.string().required("Name is required"),
  percentage: Yup.number().typeError("Percentage must be a valid number"),
  cap: Yup.number().typeError("Cap must be a valid number"),
});

export const addChargesNoCapSchema = Yup.object().shape({
  chargeTypeId: Yup.string().required("Charge Type is required"),
  name: Yup.string().required("Name is required"),
  percentage: Yup.number().typeError("Percentage must be a valid number"),
});

export const addChargesRangeSchema = Yup.object().shape({
  chargeTypeId: Yup.string().required("Charge Type is required"),
  name: Yup.string().required("Name is required"),
  // description: Yup.string().required("Description is required"),
  from: Yup.number().typeError("From value must be a valid number"),
  to: Yup.number().typeError("To value must be a valid number"),
  rangeAmount: Yup.number().typeError("Range Amount must be a valid number"),
});
