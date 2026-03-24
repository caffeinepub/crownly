import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import { AuthProvider } from "./context/AuthContext";
import AdminPanel from "./pages/AdminPanel";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

export type Route = "/" | "/login" | "/signup" | "/dashboard" | "/admin";

export interface RouterContextValue {
  navigate: (to: Route) => void;
  currentRoute: Route;
}

import { createContext, useContext } from "react";

const RouterContext = createContext<RouterContextValue>({
  navigate: () => {},
  currentRoute: "/",
});

export function useRouter() {
  return useContext(RouterContext);
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<Route>("/");

  const navigate = (to: Route) => setCurrentRoute(to);

  const renderPage = () => {
    switch (currentRoute) {
      case "/login":
        return <Login />;
      case "/signup":
        return <Signup />;
      case "/dashboard":
        return <Dashboard />;
      case "/admin":
        return <AdminPanel />;
      default:
        return <Landing />;
    }
  };

  return (
    <RouterContext.Provider value={{ navigate, currentRoute }}>
      <AuthProvider>
        {renderPage()}
        <Toaster />
      </AuthProvider>
    </RouterContext.Provider>
  );
}
