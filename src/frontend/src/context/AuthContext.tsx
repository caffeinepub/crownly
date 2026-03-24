import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { type UserProfile, UserType } from "../backend.d";

interface AuthContextValue {
  profile: UserProfile | null;
  setProfile: (p: UserProfile | null) => void;
  logout: () => void;
  isLoggedIn: boolean;
}

const AuthContext = createContext<AuthContextValue>({
  profile: null,
  setProfile: () => {},
  logout: () => {},
  isLoggedIn: false,
});

const STORAGE_KEY = "crownly_profile";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored) as UserProfile;
    } catch {
      // ignore
    }
    return null;
  });

  const setProfile = (p: UserProfile | null) => {
    setProfileState(p);
    if (p) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const logout = () => setProfile(null);

  return (
    <AuthContext.Provider
      value={{ profile, setProfile, logout, isLoggedIn: !!profile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export { UserType };
