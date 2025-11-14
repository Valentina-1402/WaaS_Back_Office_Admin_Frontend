# Route Guard Logout System

## Overview

The route guard system automatically logs out users when they attempt to access modules or pages they don't have permission for, instead of showing a "No Access" page.

## How It Works

### 1. Automatic Route Protection

The `RouteGuard` component is applied at the dashboard layout level and automatically checks permissions for all routes:

```typescript
// app/(dashboard)/layout.tsx
function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard>
      <SidebarProvider>
        {/* Dashboard content */}
        {children}
      </SidebarProvider>
    </RouteGuard>
  );
}
```

### 2. Module Mapping

The system maps URL paths to permission modules:

```typescript
const PATH_TO_MODULE_MAP: Record<string, string> = {
  "/organizations": "organisations",
  "/transactions": "transactions", 
  "/wallets": "wallets",
  "/charges": "charges",
  "/teams-management": "team-management",
  "/customers": "customers",
  "/dashboard": "dashboard",
};
```

### 3. Permission Checking

When a user navigates to a protected route:

1. **Check Module**: Maps the current URL to a permission module
2. **Verify Access**: Checks if user has permission for that module
3. **Logout if Unauthorized**: If no permission, logs out user and redirects to signin

```typescript
// If no access, log out the user
if (!access) {
  console.warn(`Access denied: User attempted to access ${currentModule} without permission`);
  logout();
  router.push(`/${SIGNIN_ROUTE}`);
}
```

## Page-Level Protection

For specific pages that need extra protection, use `PageRouteGuard`:

```typescript
// Example: Protecting a specific organization page
import PageRouteGuard from "@/components/page-route-guard";

export default function OrganizationPage() {
  return (
    <PageRouteGuard requiredModule="organisations" requiredAction="Read">
      <div>
        {/* Organization content */}
      </div>
    </PageRouteGuard>
  );
}
```

## Wildcard Permission Support

Users with `"*"` permission have access to all modules and won't be logged out:

```typescript
// User permissions: ["*"]
// Result: Access to all modules ✅

// User permissions: ["dashboard.Read", "organisations.Edit"]
// Result: Access only to dashboard and organisations ✅
// Attempting to access /transactions will log out user ❌
```

## Security Benefits

### 1. Immediate Logout
- Users are immediately logged out when accessing unauthorized modules
- No opportunity to see sensitive content
- Prevents unauthorized access attempts

### 2. Console Logging
- All unauthorized access attempts are logged to console
- Helps with security monitoring and debugging
- Tracks which modules users are trying to access

### 3. Clean Redirect
- Users are redirected to signin page after logout
- No confusing "No Access" pages
- Clear security boundary

## Usage Examples

### Basic Route Protection
```typescript
// Automatically protects all dashboard routes
<RouteGuard>
  <DashboardLayout>
    {/* All child routes are protected */}
  </DashboardLayout>
</RouteGuard>
```

### Specific Page Protection
```typescript
// Protect a specific page with specific permissions
<PageRouteGuard 
  requiredModule="organisations" 
  requiredAction="Edit"
  moduleDisplayName="Organizations"
>
  <OrganizationEditPage />
</PageRouteGuard>
```

### Dynamic Route Protection
```typescript
// Dynamic routes are automatically handled
// /organizations/123/edit -> checks "organisations" permission
// /wallets/456/transactions -> checks "wallets" permission
```

## Error Handling

### Loading State
- Shows loading spinner while checking permissions
- Prevents flash of unauthorized content

### Graceful Fallback
- Unknown routes are allowed (for dynamic routes)
- No false positives for legitimate routes

### Console Warnings
- Logs unauthorized access attempts
- Helps with security monitoring

## Configuration

### Adding New Modules
```typescript
// Add new module to PATH_TO_MODULE_MAP
const PATH_TO_MODULE_MAP: Record<string, string> = {
  // ... existing modules
  "/new-module": "new-module",
  "/new-module/": "new-module",
};
```

### Custom Module Names
```typescript
// Use custom display names for better UX
<PageRouteGuard 
  requiredModule="team-management"
  moduleDisplayName="Team Management"
>
  {/* Content */}
</PageRouteGuard>
```

## Best Practices

1. **Always use RouteGuard** at the layout level for automatic protection
2. **Use PageRouteGuard** for specific pages that need extra security
3. **Test with different user roles** to ensure proper protection
4. **Monitor console logs** for unauthorized access attempts
5. **Keep module names consistent** between routes and permissions

## Security Considerations

- Users are immediately logged out on unauthorized access
- No sensitive content is shown before logout
- All access attempts are logged for monitoring
- Wildcard permissions are properly handled
- Dynamic routes are gracefully handled 