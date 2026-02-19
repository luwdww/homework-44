import { createContext } from "react";

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface AppContextType {
  users: User[];
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);
