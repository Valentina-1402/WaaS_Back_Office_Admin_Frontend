import * as Yup from "yup";

export const inviteUsersSchema = Yup.object().shape({
  email: Yup.string()
    .required("Email is required")
    .email("Please enter a valid email address"),
  firstName: Yup.string().required("First Name is required"),
  lastName: Yup.string().required("Last Name is required"),
  roleId: Yup.string().required("Role is required"),
});

export const addRoleSchema = Yup.object().shape({
  name: Yup.string()
    .required("Role name is required")
    .min(2, "Role name must be at least 2 characters"),

  description: Yup.string()
    .optional(),

  permissions: Yup.array()
    .of(
      Yup.object().shape({
        id: Yup.string().required(),
        permissionId: Yup.string().required(),
        originalName: Yup.string().required(),
        enabled: Yup.boolean().required(),
        accessLevel: Yup.string().oneOf(["View Only", "Edit", "View and Edit"]),
      })
    )
    .test(
      "at-least-one-enabled",
      "At least one permission must be selected",
      (permissions) =>
        Array.isArray(permissions) &&
        permissions.some((perm) => perm.enabled)
    ),
});
