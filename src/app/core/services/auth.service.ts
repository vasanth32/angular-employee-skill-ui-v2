import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { LoginRequest, AuthResponse } from '../../models/auth.models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly TOKEN_KEY = 'authToken';
    private readonly ROLE_KEY = 'userRole';
    private readonly API_URL = `${environment.apiUrl}/api/auth`;

    private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.isAuthenticated());
    public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

    constructor(private http: HttpClient) {
        // Initialize authentication state
        this.checkAuthState();
    }

    /**
     * Login user with email and password
     * @param email User email
     * @param password User password
     * @returns Observable<AuthResponse>
     */
    login(email: string, password: string): Observable<AuthResponse> {
        const loginRequest: LoginRequest = { email, password };

        return this.http.post<AuthResponse>(`${this.API_URL}/login`, loginRequest).pipe(
            tap((response: AuthResponse) => {
                // Store token and role in localStorage
                this.setToken(response.token);
                this.setRole(response.role);
                this.isAuthenticatedSubject.next(true);
            }),
            catchError((error: HttpErrorResponse) => {
                return this.handleError(error);
            })
        );
    }

    /**
     * Logout user - clears token and role from storage
     */
    logout(): void {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.ROLE_KEY);
        this.isAuthenticatedSubject.next(false);
    }

    /**
     * Get stored authentication token
     * @returns string | null
     */
    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    /**
     * Check if user is authenticated
     * @returns boolean
     */
    isAuthenticated(): boolean {
        const token = this.getToken();
        if (!token) {
            return false;
        }

        // Optional: Check if token is expired (if JWT has expiration)
        // For now, we'll just check if token exists
        return true;
    }

    /**
     * Get user role from storage
     * @returns string | null
     */
    getUserRole(): string | null {
        return localStorage.getItem(this.ROLE_KEY);
    }

    /**
     * Set authentication token in localStorage
     * @param token JWT token
     */
    private setToken(token: string): void {
        localStorage.setItem(this.TOKEN_KEY, token);
    }

    /**
     * Set user role in localStorage
     * @param role User role
     */
    private setRole(role: string): void {
        localStorage.setItem(this.ROLE_KEY, role);
    }

    /**
     * Check and update authentication state
     */
    private checkAuthState(): void {
        const authenticated = this.isAuthenticated();
        this.isAuthenticatedSubject.next(authenticated);
    }

    /**
     * Handle HTTP errors
     * @param error HttpErrorResponse
     * @returns Observable<never>
     */
    private handleError(error: HttpErrorResponse): Observable<never> {
        let errorMessage = 'An unknown error occurred';

        if (error.error instanceof ErrorEvent) {
            // Client-side error
            errorMessage = `Error: ${error.error.message}`;
        } else {
            // Server-side error
            switch (error.status) {
                case 401:
                    errorMessage = 'Invalid email or password';
                    // Clear any existing auth data on 401
                    this.logout();
                    break;
                case 403:
                    errorMessage = 'Access forbidden';
                    break;
                case 404:
                    errorMessage = 'Resource not found';
                    break;
                case 500:
                    errorMessage = 'Internal server error. Please try again later';
                    break;
                default:
                    errorMessage = error.error?.message || `Error Code: ${error.status}\nMessage: ${error.message}`;
            }
        }

        return throwError(() => new Error(errorMessage));
    }
}

