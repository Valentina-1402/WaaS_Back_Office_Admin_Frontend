// Permission types
export type Permission = string;
export type Module =
  | "dashboard"
  | "wallets"
  | "customers"
  | "transactions"
  | "organizations"
  | "teams-management"
  | "organisation-short-name"
  | "charges"
  | "pos"
  | "cards"
  | "payouts"
  | "cashback";

export type Action = "Read" | "Edit";

// Navigation items with their required permissions
export const NAVIGATION_PERMISSIONS = {
  dashboard: "dashboard.Read",
  organizations: "organizations.Read",
  transactions: "transactions.Read",
  wallets: "wallets.Read",
  charges: "charges.Read",
  cashback: "cashback.Read",
  pos: "pos.Read",
  cards: "cards.Read",
  payouts: "payouts.Read",
  "teams-management": "teams-management.Read",
  documentation: null, // No permission required
  support: null,
  reconciliation: null,
} as const;

// Permission checking utilities
export const hasPermission = (
  userPermissions: string[],
  requiredPermission: string
): boolean => {
  if (!userPermissions || userPermissions.length === 0) return false;

  // Check for wildcard permission - grants access to everything
  if (userPermissions.includes("*")) return true;
  // Check for exact permission match
  return userPermissions.includes(requiredPermission);
};

export const hasModulePermission = (
  userPermissions: string[],
  module: Module,
  action: Action = "Read"
): boolean => {
  const requiredPermission = `${module}.${action}`;
  return hasPermission(userPermissions, requiredPermission);
};

export const hasAnyModulePermission = (
  userPermissions: string[],
  modules: Module[]
): boolean => {
  return modules.some((module) => hasModulePermission(userPermissions, module));
};

// Check if user can access a specific route/module
export const canAccessModule = (
  userPermissions: string[],
  module: keyof typeof NAVIGATION_PERMISSIONS
): boolean => {
  const requiredPermission = NAVIGATION_PERMISSIONS[module];
  // If no permission required, allow access
  if (!requiredPermission) return true;

  return hasPermission(userPermissions, requiredPermission);
};

// Get filtered navigation items based on user permissions
export const getFilteredNavigation = (userPermissions: string[]) => {
  // console.log("getFilteredNavigation - userPermissions:", userPermissions);

  const mainItems = [
    {
      title: "Dashboard",
      module: "dashboard" as keyof typeof NAVIGATION_PERMISSIONS,
      icon: "dashboard",
      url: "/dashboard",
    },
    {
      title: "Organizations",
      module: "organizations" as keyof typeof NAVIGATION_PERMISSIONS,
      icon: "organizations",
      url: "/organizations",
    },
    {
      title: "Transactions",
      module: "transactions" as keyof typeof NAVIGATION_PERMISSIONS,
      icon: "transactions",
      url: "/transactions",
    },
    {
      title: "Wallets",
      module: "wallets" as keyof typeof NAVIGATION_PERMISSIONS,
      icon: "wallets",
      url: "/wallets",
    },
    {
      title: "Charges",
      module: "charges" as keyof typeof NAVIGATION_PERMISSIONS,
      icon: "charges",
      url: "/charges",
    },
    {
      title: "Cashback",
      module: "cashback" as keyof typeof NAVIGATION_PERMISSIONS,
      icon: "cashback",
      url: "/cashback",
    },
    {
      title: "POS Module",
      module: "pos" as keyof typeof NAVIGATION_PERMISSIONS,
      icon: "pos",
      url: "/pos",
    },
    {
      title: "Payouts",
      module: "payouts" as keyof typeof NAVIGATION_PERMISSIONS,
      icon: "payouts",
      url: "/payouts",
    },
    {
      title: "Cards",
      module: "cards" as keyof typeof NAVIGATION_PERMISSIONS,
      icon: "cards",
      url: "/cards",
    },
    {
      title: "Teams Management",
      module: "teams-management" as keyof typeof NAVIGATION_PERMISSIONS,
      icon: "teams-management",
      url: "/teams-management",
    },
    {
      title: "Reconciliation",
      module: "reconciliation" as keyof typeof NAVIGATION_PERMISSIONS,
      icon: "teams-management",
      url: "/reconciliation",
    },
  ];

  const bottomItems = [
    // {
    //     title: "Documentation",
    //     module: "documentation" as keyof typeof NAVIGATION_PERMISSIONS,
    //     icon: "documentation",
    //     url: "/documentation",
    // },
    // {
    //     title: "Customer Support",
    //     module: "support" as keyof typeof NAVIGATION_PERMISSIONS,
    //     icon: "support",
    //     url: "/support",
    // },
    {
      title: "Logout",
      module: null,
      icon: "logout",
      url: null,
    },
  ];

  // Check if user has wildcard permission
  const hasWildcardPermission = userPermissions.includes("*");
  // console.log("hasWildcardPermission:", hasWildcardPermission, userPermissions);

  // Filter main items based on permissions
  const filteredMainItems = mainItems.filter((item) => {
    if (!item.module) return true;

    if (hasWildcardPermission) {
      // console.log(`Wildcard permission - showing ${item.title}`);
      return true;
    }

    const hasAccess = canAccessModule(userPermissions, item.module);
    // console.log(`Checking ${item.title} (${item.module}): ${hasAccess}`);
    return hasAccess;
  });

  // Filter bottom items (documentation and support don't require permissions)
  const filteredBottomItems = bottomItems.filter((item) => {
    if (!item.module) return true;

    if (hasWildcardPermission) {
      // console.log(`Wildcard permission - showing ${item.title}`);
      return true;
    }

    const hasAccess = canAccessModule(userPermissions, item.module);
    // console.log(`Checking ${item.title} (${item.module}): ${hasAccess}`);
    return hasAccess;
  });

  // console.log("filteredMainItems:", filteredMainItems.map(item => item.title));
  // console.log("filteredBottomItems:", filteredBottomItems.map(item => item.title));

  return {
    mainItems: filteredMainItems,
    bottomItems: filteredBottomItems,
  };
};

// Check if user can perform specific actions
export const canPerformAction = (
  userPermissions: string[],
  module: Module,
  action: Action = "Read"
): boolean => {
  return hasModulePermission(userPermissions, module, action);
};

// Check if user can edit (has Edit permission)
export const canEdit = (userPermissions: string[], module: Module): boolean => {
  return canPerformAction(userPermissions, module, "Edit");
};

// Check if user can only view (has Read permission but no Edit)
export const canOnlyView = (
  userPermissions: string[],
  module: Module
): boolean => {
  const canRead = hasModulePermission(userPermissions, module, "Read");
  const canEditModule = hasModulePermission(userPermissions, module, "Edit");
  return canRead && !canEditModule;
};

// Get user role for display
export const getUserRole = (userRole: string): string => {
  const role = userRole || "member";

  // Map internal role names to display names
  const roleMap: Record<string, string> = {
    superAdmin: "Super Admin",
    admin: "Admin",
    member: "Member",
  };

  return roleMap[role] || role;
};

// Check if user is SuperAdmin
export const isSuperAdmin = (userRole: string): boolean => {
  const role = userRole?.toLowerCase();
  return role === "superadmin" || role?.includes("super admin");
};

// Check if user is Admin
export const isAdmin = (userRole: string): boolean => {
  const role = userRole?.toLowerCase();
  return role === "admin";
};

// Check if user is Member
export const isMember = (userRole: string): boolean => {
  const role = userRole?.toLowerCase();
  return role === "member";
};
