// Format file size
export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + "B";
  else if (bytes < 1048576) return (bytes / 1024).toFixed(0) + "KB";
  else return (bytes / 1048576).toFixed(1) + "MB";
};

// Simulate file upload progress
export const simulateFileUpload = (
  fileId: string,
  setFiles: (arg0: { (prev: any[]): any[]; (prev: any[]): any[] }) => void
) => {
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 10) + 5;

    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);

      setFiles((prev: any[]) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, progress, uploaded: true } : f
        )
      );
    } else {
      setFiles((prev: any[]) =>
        prev.map((f) => (f.id === fileId ? { ...f, progress } : f))
      );
    }
  }, 300);
};

// export const formatNumber = (num: number | string) =>
//   isNaN(Number(num)) ? "-" : Number(num).toFixed(2).toLocaleString();

export const formatNumber = (num: number | string) => {
  const value = typeof num === "string" ? Number(num) : num;
  if (isNaN(value)) return "-";
  return value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

export const getStatusDisplayName = (status: string) => {
  switch (status) {
    case "completed":
      return "Successful";
    case "pending":
      return "Pending";
    case "failed":
      return "Failed";
    default:
      return status.charAt(0).toUpperCase() + status.slice(1);
  }
};

export function isEmpty(obj: {}) {
  return Object.keys(obj).length === 0;
}

export const formatKey = (key: string) => {
  return key
    .replace(/([A-Z])/g, " $1") // insert space before uppercase
    .replace(/^./, (str) => str.toUpperCase()); // capitalize first letter
};

export const getRoleBadgeColor = (role: string) => {
  switch (role) {
    case "SuperAdmin":
      return "bg-primary text-white hover:bg-primary";
    case "Admin":
      return "bg-[#47536C] text-white hover:bg-[#47536C]";
    case "Member":
      return "bg-[#34B53A] text-white hover:bg-[#34B53A]";
    default:
      return "bg-gray-500 text-white hover:bg-gray-600"; // Default gray for unknown roles
  }
};

export function addSpaceToCaps(text: string): string {
  return text.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
}

export const groupPermissions = (permissions: string[]) => {
  const grouped: Record<string, { read: boolean; edit: boolean }> = {};

  permissions.forEach((perm) => {
    const [group, , access] = perm.split(".");
    if (!grouped[group]) grouped[group] = { read: false, edit: false };

    if (access === "Read") grouped[group].read = true;
    if (access === "Edit") grouped[group].edit = true;
  });

  return grouped;
};

export function extractMainModules(permissions: string[]): string[] {
  const modules = permissions.map((permission) => permission.split(".")[0]);
  return Array.from(new Set(modules));
}

export const roleColors: any = {
  superadmin: "#725AC1",
  admin: "#02A0FC",
  user: "#34B53A",
  member: "#34B53A",
  vieworganizationonly: "#34B53A",
  default: "#6B7280", // Default gray color for unknown roles
};

// Helper function to safely get role color with fallback
export const getRoleColor = (role: string): string => {
  if (!role) return roleColors.default;

  const roleKey = toPascalCase(role)?.toLowerCase();
  return roleColors[roleKey] || roleColors.default;
};

export const permissionColors: any = {
  superadminmodules: { bg: "#F0E7FF", text: "#200D5D" },
  allmodules: { bg: "#FFF7E5", text: "#CE6700" },
  user: { bg: "#E6F6FF", text: "#02A0FC" },
  member: { bg: "#E6F6FF", text: "#02A0FC" },
  organizations: { bg: "#E6F6FF", text: "#02A0FC" },
  default: { bg: "#F3F4F6", text: "#6B7280" }, // Default gray for unknown permissions
};

// Helper function to safely get permission colors with fallback
export const getPermissionColors = (
  permission: string
): { bg: string; text: string } => {
  if (!permission) return permissionColors.default;

  const permissionKey = toPascalCase(permission)?.toLowerCase();
  return permissionColors[permissionKey] || permissionColors.default;
};

// Helper function to parse comma-separated permissions
export const parsePermissions = (permissionsString: string): string[] => {
  if (!permissionsString) return [];
  return permissionsString
    .split(",")
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
};

export function toPascalCase(input: string) {
  return input
    ?.split(" ")
    ?.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("")
    .toLowerCase();
}

export function parseApiError(input: any) {
  try {
    // Ensure input is a string
    const str = typeof input === "string" ? input : String(input);

    // Remove all "ApiError:" prefixes (one or more)
    const cleaned = str.replace(/^(ApiError:\s*)+/, "");

    // Parse JSON
    return JSON.parse(cleaned);
  } catch (err) {
    return null;
  }
}
