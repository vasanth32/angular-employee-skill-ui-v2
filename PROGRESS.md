# Employee Skill Management - Progress Tracker

This document tracks the progress of the Employee Skill Management Angular application and explains the concepts implemented in each task.

---

## Task 1.1 – Angular Project Setup & Environment Configuration ✅

**Status:** Completed  
**Date:** 2026-01-08

### What We Implemented

1. ✅ **Angular Project Created**
   - Project name: `employee-skill-ui`
   - Routing enabled
   - SCSS styling configured

2. ✅ **Angular Material Installed & Configured**
   - Angular Material v19.0.0
   - Angular CDK v19.0.0
   - Angular Animations (already included)
   - Theme: Azure Blue (prebuilt theme)

3. ✅ **Environment Files Created**
   - `src/environments/environment.ts` (Development)
   - `src/environments/environment.prod.ts` (Production)

4. ✅ **Folder Structure Created**
   ```
   src/app/
   ├── models/
   │   ├── auth.models.ts
   │   ├── employee.models.ts
   │   ├── skill.models.ts
   │   └── search.models.ts
   └── core/
       ├── services/
       ├── interceptors/
       └── guards/
   ```

5. ✅ **Angular Material Theme Configured**
   - Theme configured in `angular.json`
   - Global styles updated in `src/styles.scss`

---

## Task 2.1 – Create AuthService (Login & Token Handling) ✅

**Status:** Completed  
**Date:** 2026-01-08

### What We Implemented

1. ✅ **Authentication Interfaces Created**
   - `LoginRequest` interface in `auth.models.ts`
   - `AuthResponse` interface in `auth.models.ts`

2. ✅ **AuthService Created** (`src/app/core/services/auth.service.ts`)
   - `login(email, password)` - Authenticates user and stores token/role
   - `logout()` - Clears authentication data
   - `getToken()` - Retrieves stored JWT token
   - `isAuthenticated()` - Checks if user is authenticated
   - `getUserRole()` - Retrieves user role from storage

3. ✅ **Token & Role Storage**
   - Token stored in `localStorage['authToken']`
   - Role stored in `localStorage['userRole']`
   - Secure storage implementation

4. ✅ **Error Handling**
   - HTTP error handling with specific messages
   - 401 Unauthorized handling (auto-logout)
   - Client-side and server-side error differentiation

5. ✅ **Service Registration**
   - HttpClient provider added to `app.config.ts`
   - AuthService registered with `providedIn: 'root'`
   - Observable-based authentication state management

---

## 🎓 Learning Concepts Explained

### 1. Angular Project Structure

**Why it matters:**
- Angular follows a specific folder structure that scales well for enterprise applications
- Clear separation of concerns makes code maintainable and testable

**Key Components:**
- **`src/app/`**: Main application code
- **`src/environments/`**: Environment-specific configuration
- **`angular.json`**: Project configuration and build settings
- **`package.json`**: Dependencies and scripts

**Real-world application:**
- Large teams can work on different modules without conflicts
- Clear structure helps new developers onboard quickly
- Standard structure makes it easier to integrate with CI/CD pipelines

---

### 2. Environment-Based Configuration

**Why it matters:**
- Different environments (dev, staging, prod) need different configurations
- API URLs, feature flags, and other settings vary by environment
- Prevents hardcoding values that change between environments

**How it works:**
```typescript
// environment.ts (Development)
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5112'
};

// environment.prod.ts (Production)
export const environment = {
  production: true,
  apiUrl: 'https://your-production-api-url.com'
};
```

**Usage in code:**
```typescript
import { environment } from '../environments/environment';

// Use environment.apiUrl for API calls
this.http.get(`${environment.apiUrl}/api/employees`)
```

**Real-world application:**
- Development uses localhost API
- Production uses live API endpoint
- Build process automatically uses correct environment file
- No code changes needed when deploying to different environments

---

### 3. Scalable Folder Architecture

**Why it matters:**
- Organizes code logically for maintainability
- Makes it easy to find and modify code
- Supports team collaboration

**Our Structure:**

#### **`models/`** - Data Models
- TypeScript interfaces and classes
- Defines data structures used throughout the app
- Single source of truth for data shapes
- Example: `Employee`, `Skill`, `User` interfaces

#### **`core/`** - Core Functionality
- **`services/`**: Business logic and API communication
  - HTTP services
  - Data transformation
  - State management
- **`interceptors/`**: HTTP interceptors
  - Add authentication tokens
  - Handle errors globally
  - Log requests/responses
- **`guards/`**: Route guards
  - Protect routes (authentication)
  - Check permissions (authorization)
  - Redirect unauthorized users

**Real-world application:**
- Models ensure type safety across the application
- Services centralize business logic (DRY principle)
- Interceptors handle cross-cutting concerns (authentication, logging)
- Guards protect sensitive routes

---

### 4. Angular Material Integration

**Why it matters:**
- Provides pre-built, accessible UI components
- Consistent design system
- Reduces development time
- Built-in accessibility features

**What was configured:**
- Material theme (Azure Blue) in `angular.json`
- Global Material styles in `src/styles.scss`
- Material components ready to use

**Real-world application:**
- Buttons, forms, tables, dialogs available out of the box
- Consistent look and feel across the application
- Mobile-responsive components
- WCAG accessibility compliance

---

### 5. JWT-Based Authentication

**Why it matters:**
- Stateless authentication (no server-side session storage needed)
- Secure token-based authentication
- Scalable for distributed systems
- Standard industry practice

**How it works:**
```typescript
// Login flow
login(email: string, password: string): Observable<AuthResponse> {
  return this.http.post<AuthResponse>(`${this.API_URL}/login`, { email, password })
    .pipe(
      tap((response) => {
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('userRole', response.role);
      })
    );
}
```

**Token Storage:**
- Stored in `localStorage` for persistence across browser sessions
- Token sent with every authenticated HTTP request (via interceptor - next task)
- Role stored separately for authorization checks

**Real-world application:**
- User logs in once, token persists until logout
- Token included in Authorization header for API calls
- Role-based access control (RBAC) for different user permissions
- Secure, stateless authentication suitable for microservices

---

### 6. Service Pattern & Dependency Injection

**Why it matters:**
- Centralizes business logic
- Reusable across components
- Easy to test and mock
- Follows Single Responsibility Principle

**How it works:**
```typescript
@Injectable({
  providedIn: 'root'  // Singleton service
})
export class AuthService {
  constructor(private http: HttpClient) {}
}
```

**Service Registration:**
- `providedIn: 'root'` - Creates a singleton service available app-wide
- Angular's Dependency Injection (DI) automatically provides the service
- No need to manually add to providers array (standalone approach)

**Real-world application:**
- One instance of AuthService shared across all components
- Components inject the service via constructor
- Easy to mock for unit testing
- Centralized authentication logic prevents code duplication

---

### 7. Reactive Programming with RxJS

**Why it matters:**
- Handles asynchronous operations elegantly
- Powerful operators for data transformation
- Error handling built-in
- Observable streams for state management

**Key RxJS Operators Used:**
- `tap()` - Side effects (store token, update state)
- `catchError()` - Error handling
- `map()` - Transform data
- `BehaviorSubject` - Observable state management

**Example:**
```typescript
private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.isAuthenticated());
public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

// Components can subscribe to authentication state changes
this.authService.isAuthenticated$.subscribe(isAuth => {
  // React to auth state changes
});
```

**Real-world application:**
- Components react to authentication state changes automatically
- UI updates when user logs in/out
- No manual state synchronization needed
- Reactive programming pattern for modern Angular apps

---

### 8. Error Handling Strategy

**Why it matters:**
- Better user experience with meaningful error messages
- Security (don't expose sensitive error details)
- Consistent error handling across the application
- Automatic cleanup on authentication errors

**Error Handling Approach:**
```typescript
private handleError(error: HttpErrorResponse): Observable<never> {
  switch (error.status) {
    case 401:
      this.logout();  // Auto-logout on unauthorized
      return throwError(() => new Error('Invalid email or password'));
    case 403:
      return throwError(() => new Error('Access forbidden'));
    // ... more cases
  }
}
```

**Real-world application:**
- User-friendly error messages (not technical details)
- Automatic logout on 401 (token expired/invalid)
- Different handling for different error types
- Centralized error handling reduces code duplication

---

## 📋 Next Steps

- [x] Task 1.1 - Angular Project Setup & Environment Configuration
- [x] Task 2.1 - Create AuthService (Login & Token Handling)
- [ ] Task 2.2 - Create Auth Interceptor (Token Injection)
- [ ] Task 2.3 - Create Auth Guard (Route Protection)
- [ ] Task 1.3 - Employee Management Module
- [ ] Task 1.4 - Skill Management Module
- [ ] Task 1.5 - Search Functionality

---

## 🔧 Technical Details

### Dependencies Installed
- `@angular/material@^19.0.0`
- `@angular/cdk@^19.0.0`
- `@angular/animations@^19.1.0` (already included)

### Angular Version
- Angular 19.1.0

### Build Configuration
- Theme: `@angular/material/prebuilt-themes/azure-blue.css`
- Style language: SCSS
- Routing: Enabled
- HttpClient: Configured with `provideHttpClient()`

### Authentication Implementation
- **Service Location:** `src/app/core/services/auth.service.ts`
- **Models Location:** `src/app/models/auth.models.ts`
- **Storage:** localStorage (authToken, userRole)
- **API Endpoint:** `${environment.apiUrl}/api/auth/login`
- **Error Handling:** Comprehensive HTTP error handling with 401 auto-logout

---

## 📝 Notes

- All folder structures use `.gitkeep` files to ensure empty directories are tracked in Git
- Environment files are automatically swapped during build based on configuration
- Angular Material theme can be customized later if needed
- AuthService uses BehaviorSubject for reactive authentication state management
- Token and role are stored in localStorage for persistence across browser sessions
- 401 errors automatically trigger logout to clear invalid authentication data

