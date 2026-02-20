import { useState, useEffect } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
}

const STORAGE_KEY = "taskmanager_user";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoading(false);
  }, []);

  const login = (email: string, password: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem("taskmanager_users") || "[]");
        const found = users.find((u: User & { password: string }) => u.email === email && u.password === password);
        if (found) {
          const { password: _, ...userWithoutPassword } = found;
          setUser(userWithoutPassword);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(userWithoutPassword));
          resolve();
        } else {
          reject(new Error("Invalid email or password"));
        }
      }, 600);
    });
  };

  const signup = (name: string, email: string, password: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem("taskmanager_users") || "[]");
        if (users.find((u: User) => u.email === email)) {
          reject(new Error("Email already exists"));
          return;
        }
        const newUser: User & { password: string } = {
          id: Date.now().toString(),
          name,
          email,
          password,
        };
        users.push(newUser);
        localStorage.setItem("taskmanager_users", JSON.stringify(users));
        const { password: _, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userWithoutPassword));
        resolve();
      }, 600);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return { user, loading, login, signup, logout };
}
