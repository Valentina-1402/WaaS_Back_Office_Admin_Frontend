# Role-Based Access Control (RBAC) Implementation

This document outlines the comprehensive RBAC system implemented in the WaaS Back Office Admin Frontend.

## Overview

The RBAC system ensures that logged-in members only see and access features according to their assigned role and permissions.

## System Components

### 1. Permission Types

```typescript
// Permission format: {Module}.{Action}.{AccessLevel}
// Examples:
// - dashboard.Read
// - customers.Edit  
// - wallets.Read
// - transactions.Edit
```

### 2. Available Modules

- **dashboard** - Dashboard access
- **wallets** - Wallet management
- **customers** - Customer management  
- **transactions** - Transaction management
- **organisations** - Organization management
- **team-management** - Team management
- **organisation-short-name** - Organization short name
- **charges** - Charges management
- **payouts** - Payout management

### 3. Available Actions

- **Read** - View-only access
- **Edit** - Full CRUD access

## Usage Examples

### 1. Route Protection

Protect entire pages or routes:

```tsx
import { RequireOrganizationsAccess } from "@/components/route-guard";

const OrganizationsPage = () => {
  return (
    <RequireOrganizationsAccess>
      <div>Organizations content</div>
    </RequireOrganizationsAccess>
  );
};
```

### 2. Component Protection

Protect specific components or sections:

```tsx
import { ProtectedRoute } from "@/components/protected-route";

const MyComponent = () => {
  return (
    <div>
      <h1>Public content</h1>
      
      <ProtectedRoute requiredModule="customers" requiredAction="Edit">
        <button>Edit Customer</button>
      </ProtectedRoute>
      
      <ProtectedRoute requiredModule="customers" requiredAction="Read">
        <div>Customer list (read-only)</div>
      </ProtectedRoute>
    </div>
  );
};
```

### 3. Conditional Rendering

Use the `usePermissions` hook for conditional logic:

```tsx
import { usePermissions } from "@/hooks/use-permissions";

const MyComponent = () => {
  const { 
    canEdit, 
    canOnlyView, 
    hasModulePermission,
    userRole,
    isSuperAdmin 
  } = usePermissions();

  return (
    <div>
      {canEdit("customers") && (
        <button>Add New Customer</button>
      )}
      
      {canOnlyView("transactions") && (
        <div className="text-muted">View-only mode</div>
      )}
      
      {isSuperAdmin && (
        <div>Super Admin features</div>
      )}
    </div>
  );
};
```

### 4. Navigation Filtering

The sidebar automatically filters based on user permissions:

```tsx
// The sidebar will only show modules the user has access to
// This is handled automatically by the usePermissions hook
```

## Permission Checking Functions

### Basic Permission Checks

```typescript
import { usePermissions } from "@/hooks/use-permissions";

const { hasPermission, hasModulePermission } = usePermissions();

// Check specific permission
const canAccess = hasPermission("customers.Edit");

// Check module permission
const canEditCustomers = hasModulePermission("customers", "Edit");
const canViewCustomers = hasModulePermission("customers", "Read");
```

### Role-Based Checks

```typescript
const { isSuperAdmin, isAdmin, isMember, userRole } = usePermissions();

if (isSuperAdmin()) {
  // Super admin specific logic
}

if (isAdmin()) {
  // Admin specific logic  
}

if (isMember()) {
  // Member specific logic
}
```

## Convenience Components

### Route Guards

```tsx
// Pre-built route guards for common modules
<RequireDashboardAccess />
<RequireOrganizationsAccess />
<RequireTransactionsAccess />
<RequireWalletsAccess />
<RequireChargesAccess />
<RequireTeamManagementAccess />
```

### Protected Routes

```tsx
// Read-only access
<RequireRead requiredModule="customers">
  <CustomerList />
</RequireRead>

// Edit access
<RequireEdit requiredModule="customers">
  <CustomerForm />
</RequireEdit>

// Super admin only
<RequireSuperAdmin>
  <AdminPanel />
</RequireSuperAdmin>

// Admin or Super admin
<RequireAdmin>
  <ManagementPanel />
</RequireAdmin>
```

## User Roles

### 1. SuperAdmin
- **Display Name**: "Super Admin"
- **Internal Name**: `superAdmin`
- **Permissions**: Full access to all modules
- **Special Status**: Cannot be edited or deleted

### 2. Admin
- **Display Name**: "Admin"  
- **Internal Name**: `admin`
- **Permissions**: Configurable access levels
- **Can**: Manage other users, access most features

### 3. Member
- **Display Name**: "Member"
- **Internal Name**: `member` 
- **Permissions**: Limited access based on role assignment
- **Can**: View assigned modules, limited actions

## Permission Structure

### Wildcard Permissions
```typescript
// Full access to everything
permissions: ["*"]
```

### Specific Permissions
```typescript
// Example user permissions
permissions: [
  "dashboard.Read",
  "customers.Read", 
  "customers.Edit",
  "transactions.Read",
  "wallets.Read"
]
```

### Module Grouping
```typescript
// Permissions are grouped by module for display
{
  "dashboard": { read: true, edit: false },
  "customers": { read: true, edit: true },
  "transactions": { read: true, edit: false }
}
```

## Implementation in Pages

### Example: Organizations Page

```tsx
import { RequireOrganizationsAccess } from "@/components/route-guard";
import { ProtectedRoute } from "@/components/protected-route";

const OrganizationsPage = () => {
  return (
    <RequireOrganizationsAccess>
      <div>
        <h1>Organizations</h1>
        
        {/* Read access for organizations */}
        <ProtectedRoute requiredModule="organisations" requiredAction="Read">
          <OrganizationList />
        </ProtectedRoute>
        
        {/* Edit access for organizations */}
        <ProtectedRoute requiredModule="organisations" requiredAction="Edit">
          <AddOrganizationButton />
        </ProtectedRoute>
      </div>
    </RequireOrganizationsAccess>
  );
};
```

### Example: Dashboard with Conditional Features

```tsx
import { usePermissions } from "@/hooks/use-permissions";

const Dashboard = () => {
  const { canEdit, canOnlyView, isSuperAdmin } = usePermissions();

  return (
    <div>
      <h1>Dashboard</h1>
      
      {/* Always visible */}
      <DashboardStats />
      
      {/* Only if user can edit customers */}
      {canEdit("customers") && (
        <QuickCustomerActions />
      )}
      
      {/* Only if user can only view transactions */}
      {canOnlyView("transactions") && (
        <div className="text-muted">
          Transaction view-only mode
        </div>
      )}
      
      {/* Super admin only */}
      {isSuperAdmin && (
        <SystemSettings />
      )}
    </div>
  );
};
```

## Security Features

### 1. Route Protection
- Automatic redirects for unauthorized access
- Graceful fallbacks for missing permissions

### 2. Component Protection  
- Conditional rendering based on permissions
- Fallback content for unauthorized users

### 3. Navigation Filtering
- Sidebar only shows accessible modules
- Dynamic navigation based on user role

### 4. Permission Validation
- Server-side permission validation
- Client-side permission checking
- Real-time permission updates

## Best Practices

### 1. Always Use Route Guards
```tsx
// ✅ Good
<RequireOrganizationsAccess>
  <OrganizationsPage />
</RequireOrganizationsAccess>

// ❌ Bad - No protection
<OrganizationsPage />
```

### 2. Use Specific Permissions
```tsx
// ✅ Good - Specific permission
<ProtectedRoute requiredModule="customers" requiredAction="Edit">
  <EditButton />
</ProtectedRoute>

// ❌ Bad - Too broad
<ProtectedRoute requiredModule="customers">
  <EditButton />
</ProtectedRoute>
```

### 3. Provide Fallbacks
```tsx
// ✅ Good - With fallback
<ProtectedRoute 
  requiredModule="customers" 
  requiredAction="Edit"
  fallback={<div>Contact admin for edit access</div>}
>
  <EditButton />
</ProtectedRoute>
```

### 4. Use Hooks for Complex Logic
```tsx
// ✅ Good - Using hook for complex logic
const { canEdit, hasModulePermission } = usePermissions();

const showEditButton = canEdit("customers") && hasModulePermission("transactions", "Read");

return (
  <div>
    {showEditButton && <EditButton />}
  </div>
);
```

## Testing Permissions

### 1. Check Current Permissions
```tsx
const { userPermissions, userRole } = usePermissions();

console.log("User permissions:", userPermissions);
console.log("User role:", userRole);
```

### 2. Test Permission Functions
```tsx
const { hasPermission, hasModulePermission } = usePermissions();

// Test specific permission
console.log("Can edit customers:", hasPermission("customers.Edit"));

// Test module permission
console.log("Can read transactions:", hasModulePermission("transactions", "Read"));
```

This RBAC system provides comprehensive access control while maintaining a clean and maintainable codebase! 🔐 