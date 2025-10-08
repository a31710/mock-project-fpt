import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  token: string | null;
  username: string | null;
  isAuthenticated: boolean;
}

/** Initial state for authentication */
const initialState: AuthState = {
  token: null,
  username: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    /**
     * loginSuccess
     * Updates state after successful login
     * @param state - Current AuthState
     * @param action - Payload containing token and username
     */
    loginSuccess: (
      state,
      action: PayloadAction<{ token: string; username: string }>
    ) => {
      state.token = action.payload.token;
      state.username = action.payload.username;
      state.isAuthenticated = true;
    },

    /**
     * logout
     * Clears authentication state on logout
     * @param state - Current AuthState
     */
    logout: (state) => {
      state.token = null;
      state.username = null;
      state.isAuthenticated = false;
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;

export const authReducer = authSlice.reducer;
