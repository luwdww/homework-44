import { type ReactNode, useState } from "react";
import { AppContext, type User } from "./AppContext";

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [users] = useState<User[]>([
    { id: 1, name: "Alex", email: "alex@mail.com" },
    { id: 2, name: "Maria", email: "maria@mail.com" },
    { id: 3, name: "John", email: "john@mail.com" },
  ]);

  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <AppContext.Provider value={{ users, theme, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
};

