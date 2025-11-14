# Card Module Implementation

## Overview

The Card Module has been implemented as a new feature in the WaaS Back Office Admin Frontend application. It provides a comprehensive interface for managing merchant organizations within the Card Management System.

## Features

### 1. Card Operations Hub
- **Main Dashboard**: Overview of all merchants invited to the Card Management System
- **Tabbed Interface**: Three main sections:
  - All Organisations (default view)
  - Card Requests
  - Audit Logs

### 2. Organization Management
- **Organization List**: Table displaying merchant organizations with:
  - Organisation ID
  - Organization name with avatar
  - Number of cards
  - Date invited
  - Date joined
  - Status (Active, Pending, Sent, Expired)

### 3. Search and Filtering
- **Search Bar**: Search by organization name or ID
- **Date Range Picker**: Filter by date ranges
- **Status Filters**: Filter by organization status
- **Export Functionality**: Export data in various formats

### 4. Actions
- **Invite Merchant**: Button to invite new merchants
- **Organization Actions**: Dropdown menu for each organization:
  - View Details
  - Edit Organization
  - Manage Cards
  - Deactivate

## Technical Implementation

### File Structure
```
app/cards/
├── layout.tsx          # Layout wrapper with sidebar and navbar
├── page.tsx            # Main cards page component
└── api/
    └── cards/
        └── route.ts    # API endpoints for cards

components/tables/cards-table/
├── index.tsx           # Export file
├── all-cards-table.tsx # Main table component
└── cards-table-column.tsx # Table column definitions

hooks/
└── use-cards.ts        # Custom hook for cards data management

types/
└── index.ts            # Card-related type definitions
```

### Key Components

#### 1. Cards Page (`app/cards/page.tsx`)
- Main page component with tabbed interface
- Search and filter controls
- Integration with cards table

#### 2. AllCardsTable (`components/tables/cards-table/all-cards-table.tsx`)
- Table component for displaying organization data
- Integration with search, filtering, and pagination
- Uses the existing table infrastructure

#### 3. Table Columns (`components/tables/cards-table/cards-table-column.tsx`)
- Column definitions for the cards table
- Status badges with appropriate colors
- Action dropdowns for each row

#### 4. useCards Hook (`hooks/use-cards.ts`)
- Custom hook for managing cards data
- API integration with error handling
- Search, filtering, and pagination support

### API Integration

#### Mock API (`app/api/cards/route.ts`)
- GET endpoint for fetching cards with filtering and pagination
- POST endpoint for creating new cards
- Mock data for demonstration purposes

#### API Features
- Query parameter support for pagination
- Search functionality
- Status filtering
- Error handling

### Styling and Design

#### Color Scheme
- **Active Status**: Green background with green text
- **Pending Status**: Yellow background with yellow text
- **Sent Status**: Purple background with purple text
- **Expired Status**: Red background with red text

#### Component Standards
- Follows existing application design patterns
- Uses Tailwind CSS for styling
- Consistent with other modules (wallets, organizations, etc.)
- Responsive design for mobile and desktop

### Navigation Integration

#### Sidebar Navigation
- Added "Cards" menu item to the main sidebar
- Positioned between "POS Module" and "Teams Management"
- Uses credit card icon from Phosphor Icons
- Permission-based access control

#### Route Configuration
- Added `/cards` route to the application
- Integrated with existing route guard system
- Follows the same pattern as other modules

### Permission System

#### Module Permissions
- Added `cards.Read` permission to the system
- Integrated with existing permission checking
- Supports role-based access control

#### Navigation Permissions
- Cards module appears in sidebar based on user permissions
- Supports wildcard permissions for super admins
- Consistent with other module permission handling

## Usage

### Accessing the Module
1. Navigate to the Cards module from the sidebar
2. The module displays the "Card Operations Hub" dashboard
3. Use tabs to switch between different views
4. Use search and filters to find specific organizations

### Managing Organizations
1. View organization details in the table
2. Use the action dropdown (three dots) for each organization
3. Invite new merchants using the "Invite Merchant" button
4. Export data using the export functionality

### Search and Filtering
1. Use the search bar to find organizations by name or ID
2. Apply date range filters for time-based queries
3. Use status filters to view organizations by their current status
4. Combine multiple filters for precise results

## Future Enhancements

### Planned Features
- **Card Request Management**: Full implementation of card requests tab
- **Audit Logs**: Comprehensive audit trail for card operations
- **Bulk Operations**: Bulk invite, activate, or deactivate organizations
- **Advanced Filtering**: More sophisticated filter options
- **Real-time Updates**: WebSocket integration for live data updates

### API Improvements
- **Real API Integration**: Replace mock data with actual backend services
- **Webhook Support**: Real-time notifications for status changes
- **Rate Limiting**: API rate limiting and throttling
- **Caching**: Implement caching for improved performance

### UI Enhancements
- **Charts and Analytics**: Visual representation of card data
- **Dashboard Widgets**: Quick overview cards and metrics
- **Mobile Optimization**: Enhanced mobile experience
- **Dark Mode Support**: Dark theme option

## Dependencies

### Required Packages
- Next.js 14+ (for app router)
- React 18+ (for hooks and components)
- Tailwind CSS (for styling)
- TanStack Table (for data tables)
- Lucide React (for icons)
- Phosphor Icons (for sidebar icons)

### Internal Dependencies
- Existing table components and hooks
- Permission system utilities
- Route guard components
- Authentication middleware

## Testing

### Manual Testing
1. **Navigation**: Verify sidebar navigation works correctly
2. **Table Display**: Check that organization data displays properly
3. **Search**: Test search functionality with various inputs
4. **Filters**: Verify status and date filters work as expected
5. **Responsiveness**: Test on different screen sizes

### Automated Testing
- Unit tests for components and hooks
- Integration tests for API endpoints
- E2E tests for user workflows
- Accessibility testing for compliance

## Deployment

### Build Process
- Module is included in the main application build
- No additional build steps required
- Follows existing deployment pipeline

### Environment Variables
- No additional environment variables required
- Uses existing configuration for API endpoints
- Supports different environments (dev, staging, prod)

## Support and Maintenance

### Code Quality
- Follows existing code style and patterns
- Includes proper TypeScript types
- Comprehensive error handling
- Performance optimized

### Documentation
- Inline code comments for complex logic
- Component prop documentation
- API endpoint documentation
- User guide and troubleshooting

## Conclusion

The Card Module has been successfully implemented following the existing application standards and patterns. It provides a solid foundation for card management operations and can be easily extended with additional features as needed.

The implementation maintains consistency with other modules while introducing new functionality specific to card operations. The modular architecture ensures easy maintenance and future enhancements.
