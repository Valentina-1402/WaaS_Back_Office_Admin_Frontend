import * as yup from "yup";

export const documentModificationSchema = yup.object().shape({
  reason: yup.string().required("Modification request reason is required"),
  idCard: yup.boolean(),
  memart: yup.boolean(),
  cacDocument: yup.boolean(),
  utilityBill: yup.boolean(),
  boardResolution: yup.boolean(),
});
//   .test(
//     "at-least-one-document",
//     "At least one document must be selected",
//     (value) =>
//       value.idCard ||
//       value.memart ||
//       value.cacDocument ||
//       value.utilityBill ||
//       value.boardResolution
//   );
