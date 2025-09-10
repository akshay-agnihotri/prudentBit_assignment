# Patient Directory - Next.js Application

A comprehensive patient management system built with Next.js, TypeScript, and TailwindCSS that provides efficient data viewing, searching, filtering, and sorting capabilities.

## 🚀 Features

### Core Functionality

- **Dual View Modes**: Toggle between card and table layouts
- **Advanced Search**: Real-time search across patient names, medical issues, contact information
- **Smart Filtering**: Filter by medical issue and age range
- **Multi-column Sorting**: Sort by name, age, or medical issue in ascending/descending order
- **Responsive Pagination**: Customizable items per page with navigation controls
- **Debounced Search**: Optimized performance with 300ms debounce delay

### Technical Implementation

- **Local API Integration**: Custom Next.js API route serving patient data
- **TypeScript**: Strict typing throughout the application
- **Error Handling**: Comprehensive error states with retry functionality
- **Loading States**: Smooth loading indicators for better UX
- **Responsive Design**: Mobile-first approach with adaptive layouts

## 🛠 Technology Stack

- **Framework**: Next.js 15.5.2 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS 4.0
- **State Management**: React Hooks (useState, useEffect, useCallback)
- **API**: Next.js Route Handlers
- **Data**: Local JSON file (1000+ patient records)

## 📦 Installation & Setup

1. **Clone or navigate to the project directory**

   ```bash
   cd prudentbit_assignment
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗 Project Structure

```
prudentbit_assignment/
├── app/
│   ├── api/
│   │   └── patients/
│   │       └── route.ts          # API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page component
├── components/
│   ├── PatientCard.tsx           # Card view component
│   ├── PatientTable.tsx          # Table view component
│   ├── SearchAndFilters.tsx      # Search and filter controls
│   ├── Pagination.tsx            # Pagination component
│   └── UI.tsx                    # Loading and error components
├── hooks/
│   └── usePatients.ts            # Custom hook for patient data
├── lib/
│   └── api.ts                    # API utilities and helpers
├── types/
│   └── patient.ts                # TypeScript type definitions
├── data/
│   └── MOCK_DATA.json           # Patient data (1000 records)
└── README.md
```

## 🔌 API Endpoints

### GET `/api/patients`

Retrieves paginated patient data with optional filtering and sorting.

**Query Parameters:**

- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10, max: 100)
- `search` (string): Search term for names, medical issues, contact info
- `medicalIssue` (string): Filter by specific medical issue
- `sortField` (string): Sort by 'patient_name', 'age', or 'medical_issue'
- `sortDirection` (string): 'asc' or 'desc'
- `ageMin` (number): Minimum age filter
- `ageMax` (number): Maximum age filter

**Response Format:**

```json
{
  "data": [
    /* array of patient objects */
  ],
  "total": 1000,
  "page": 1,
  "limit": 10,
  "totalPages": 100
}
```

## 📊 Data Model

### Patient Object Structure

```typescript
interface Patient {
  patient_id: number;
  patient_name: string;
  age: number;
  photo_url: string | null;
  contact: PatientContact[];
  medical_issue: string;
}

interface PatientContact {
  address: string | null;
  number: string | null;
  email: string | null;
}
```

## 🎯 Key Features Implementation

### 1. Search Functionality

- Real-time search across multiple fields
- Debounced input to prevent excessive API calls
- Case-insensitive matching
- Search in: names, medical issues, email, address, phone

### 2. Filtering System

- **Medical Issue Filter**: Dropdown with all available conditions
- **Age Range Filter**: Dual-range slider for min/max age
- **Clear Filters**: Reset all filters with one click
- **Active Filter Indicator**: Visual cue when filters are applied

### 3. Sorting Capabilities

- Click column headers to sort
- Visual indicators for sort direction
- Sort by: Patient Name, Age, Medical Issue
- Maintains sort state across pagination

### 4. Pagination System

- Customizable items per page (12, 24, 48, 100)
- Page navigation with ellipsis for large page counts
- Shows current range and total items
- Mobile-responsive design

### 5. View Modes

- **Card View**: Grid layout with patient photos and key info
- **Table View**: Comprehensive data table with all fields
- Toggle between modes preserves current filters and search

## 🎨 UI/UX Design Features

### Visual Elements

- **Color-coded Medical Issues**: Each condition has a unique color badge
- **Avatar Fallbacks**: Initials displayed when photos are unavailable
- **Loading States**: Spinner animations during data fetching
- **Error Handling**: User-friendly error messages with retry options
- **Empty States**: Helpful messages when no results found

### Responsive Design

- Mobile-first approach
- Adaptive grid layouts
- Collapsible filter panels
- Touch-friendly controls
- Optimized for all screen sizes

## ⚡ Performance Optimizations

### Frontend Optimizations

- **Debounced Search**: 300ms delay to reduce API calls
- **Memoized Callbacks**: Prevents unnecessary re-renders
- **Efficient Re-renders**: Strategic use of useCallback and state management
- **Image Optimization**: Next.js Image component with error handling

### Backend Optimizations

- **Efficient Filtering**: Server-side data processing
- **Pagination**: Reduces payload size
- **Type Safety**: Comprehensive TypeScript implementation
- **Error Boundaries**: Graceful error handling

## 🔧 Development Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🧪 Testing the Application

### Manual Testing Scenarios

1. **Search Functionality**

   - Search for patient names
   - Search for medical conditions
   - Search for contact information
   - Verify debounced behavior

2. **Filter Testing**

   - Filter by medical issue
   - Adjust age range sliders
   - Combine multiple filters
   - Clear all filters

3. **Sorting Testing**

   - Sort by name (A-Z, Z-A)
   - Sort by age (low-high, high-low)
   - Sort by medical issue
   - Verify sort persistence

4. **Pagination Testing**

   - Navigate between pages
   - Change items per page
   - Verify page boundaries
   - Test with filtered results

5. **View Mode Testing**
   - Switch between card and table views
   - Verify data consistency
   - Test responsive behavior

## 🚀 Production Deployment

### Build and Deploy

```bash
npm run build
npm run start
```

### Environment Considerations

- Ensure Node.js 18+ is available
- Configure proper memory limits for large datasets
- Set up error monitoring
- Implement caching strategies for better performance

## 🔮 Future Enhancements

### Planned Features

- Export functionality (CSV/PDF)
- Advanced filtering (date ranges, multiple selections)
- Bulk operations
- Patient detail modal/page
- Data visualization charts
- Real-time updates via WebSocket

### Technical Improvements

- Server-side rendering optimization
- Database integration
- Caching layer implementation
- Comprehensive testing suite
- Accessibility improvements (WCAG compliance)

## 📝 Development Notes

### Architectural Decisions

1. **Custom Hook Pattern**: `usePatients` centralizes all patient data logic
2. **API Route Structure**: RESTful design with comprehensive query support
3. **Component Composition**: Modular components for better maintainability
4. **Type Safety**: Strict TypeScript configuration for better DX

### Code Quality Standards

- ESLint configuration for consistent code style
- TypeScript strict mode enabled
- Comprehensive error handling
- Meaningful component and function names
- Detailed inline documentation

## 🤝 Contributing

1. Follow the existing code style and patterns
2. Add TypeScript types for new features
3. Test thoroughly across different screen sizes
4. Update documentation for new features
5. Ensure accessibility standards are met

## 📄 License

This project is part of a technical assignment for PrudentBit.

---

**Built with ❤️ using Next.js, TypeScript, and TailwindCSS**
