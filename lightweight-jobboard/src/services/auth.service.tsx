export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    username: string;
  };
}

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (credentials.username === "admin" && credentials.password === "admin") {
        resolve({
          token: "fake-jwt-token",
          user: { id: 1, username: "admin" },
        });
      } else {
        reject(new Error("Invalid username or password"));
      }
    }, 800); // simulate network delay
  });
}

/**
 * Save auth token to localStorage
 * @param token - JWT token
 */
export function saveToken(token: string) {
  localStorage.setItem("auth_token", token);
}

/**
 * Get auth token from localStorage
 * @returns JWT token or null if not found
 */
export function getToken(): string | null {
  return localStorage.getItem("auth_token");
}

/**
 * Remove auth token from localStorage
 */
export function logout() {
  localStorage.removeItem("auth_token");
}
