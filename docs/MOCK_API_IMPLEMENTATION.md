# Mock API Implementation for Corporate Customers

This document describes the mock API implementation for corporate customers that provides realistic test data for development and testing purposes.

## Overview

The mock API system provides fallback data when the real backend API is unavailable, ensuring the frontend can function properly during development and testing.

## Mock Data Structure

### Corporate Customer Interface
```typescript
interface CorporateCustomer {
  id: string;
  businessName: string;
  organization?: string;
  rcNumber: string;
  dateSubmitted?: string;
  approvalReference?: string;
  status: 'approved' | 'pending' | 'modification required';
  isActive: boolean;
  created: string;
  customerId: string;
  industry: string;
  tinNumber: string;
  businessAddress: string;
  businessPhone: string;
  businessEmail: string;
  website: string;
  annualRevenue: string;
  employee: string;
  businessRegistrationDate: string;
  businessType: string;
  directors: Director[];
  documents: Document[];
}
```

### Director Interface
```typescript
interface Director {
  id: string;
  fullName: string;
  bvn: string;
  nin: string;
  address: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  nationality: string;
}
```

### Document Interface
```typescript
interface Document {
  id: string;
  fileName: string;
  type: string;
  uploadedBy: string;
  dateUploaded: string;
  url: string;
}
```

## Sample Data

The mock system includes 5 sample corporate customers:

1. **Dangote Industries Limited** - Manufacturing, Pending status
2. **MTN Nigeria Communications** - Telecommunications, Approved status
3. **Access Bank Plc** - Banking, Modification Required status
4. **Nestle Nigeria Plc** - Food & Beverage, Approved status
5. **Guinness Nigeria Plc** - Brewing, Pending status

## API Endpoints

### 1. Get All Corporate Customers
```
GET /api/mock/corporate-customers
```

**Query Parameters:**
- `Page` - Page number (default: 1)
- `PageSize` - Items per page (default: 10)
- `Search` - Search term for business name, organization, or RC number
- `status` - Filter by status (approved, pending, modification required)
- `StartDate` - Filter by start date (YYYY-MM-DD)
- `EndDate` - Filter by end date (YYYY-MM-DD)

**Response:**
```json
{
  "data": {
    "data": [...],
    "totalCount": 5,
    "totalPages": 1,
    "page": 1,
    "pageSize": 10
  }
}
```

### 2. Get Corporate Customer by ID
```
GET /api/mock/corporate-customers/{id}
```

**Response:**
```json
{
  "data": {
    "id": "corp_001",
    "businessName": "Dangote Industries Limited",
    "status": "pending",
    "directors": [...],
    "documents": [...]
  }
}
```

## Integration with Frontend

### API Client Fallback
The API client automatically falls back to mock data when the real API fails:

```typescript
getCorporateCustomers: async (params?: Record<string, any>) => {
  try {
    // Try real API first
    return await apiClient.get(`/Customers/corporate`, params);
  } catch (error) {
    // Fallback to mock data
    console.log("Using mock data for corporate customers");
    return await mockCorporateCustomersAPI.getCorporateCustomers(params);
  }
}
```

### Hooks Usage
The existing hooks (`useCorporateCustomers`, `useCorporateCustomerById`) work seamlessly with both real and mock data:

```typescript
const { corporateCustomers, isLoading, error } = useCorporateCustomers(params);
const { corporateCustomer, isLoading, error } = useCorporateCustomerById(customerId);
```

## Features

### 1. Pagination
- Supports page-based pagination
- Configurable page size
- Returns total count and total pages

### 2. Search & Filtering
- Search by business name, organization, or RC number
- Filter by status
- Date range filtering

### 3. Realistic Data
- Nigerian business context
- Realistic company names and industries
- Proper data relationships between customers, directors, and documents

### 4. Export Functionality
- Simulates CSV and Excel export
- Creates downloadable files with sample data

## Development Workflow

1. **Development**: Use mock data for frontend development
2. **Testing**: Test UI components with realistic data
3. **Integration**: Switch to real API when backend is ready
4. **Fallback**: Mock data serves as backup during API issues

## Configuration

### Environment Variables
No additional environment variables are required for mock data.

### Mock Data Customization
To modify mock data, edit `lib/mock-data/corporate-customers.ts`:

```typescript
export const mockCorporateCustomers: CorporateCustomer[] = [
  // Add or modify corporate customers here
];
```

### API Endpoint Customization
Mock API routes are located in:
- `app/api/mock/corporate-customers/route.ts` - List endpoint
- `app/api/mock/corporate-customers/[id]/route.ts` - Detail endpoint

## Benefits

1. **Development Speed**: No dependency on backend API
2. **Realistic Testing**: Test with data that matches production
3. **Offline Development**: Work without internet connection
4. **Consistent Data**: Same data across all development environments
5. **Easy Debugging**: Predictable data for troubleshooting

## Future Enhancements

1. **Dynamic Data Generation**: Generate random but realistic data
2. **Data Persistence**: Save mock data to localStorage
3. **Custom Scenarios**: Create specific test scenarios
4. **Performance Testing**: Test with large datasets
5. **Error Simulation**: Simulate various API error conditions

## Troubleshooting

### Common Issues

1. **Mock data not loading**: Check browser console for errors
2. **Type errors**: Ensure TypeScript interfaces are properly imported
3. **API fallback not working**: Verify error handling in API client

### Debug Mode
Enable debug logging by checking browser console for "Using mock data" messages.

## Conclusion

The mock API system provides a robust foundation for frontend development while maintaining compatibility with the real backend API. It ensures development can continue smoothly regardless of backend availability and provides realistic data for comprehensive testing.
