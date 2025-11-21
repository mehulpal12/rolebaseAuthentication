"use client";

import Link from "next/link";
import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Menu from "../menu/page"



// Define the user type based on your API response
interface User {
  _id: string;
  userName: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// Define API response type
interface CurrentUserResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    user: User;
  };
}

export default function DashboardClient() {
  const [user, setUser] = useState<User | null>(null);
   const { setTheme } = useTheme()

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const user = localStorage.getItem("currentUser");
        setUser(user ? JSON.parse(user) : null);
        

        if (!token) {
          console.log("No token found");
          return;
        }

        const res = await fetch("http://localhost:7000/api/v1/users/current-user", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer  ${token}`,
          },
        });

        const data: CurrentUserResponse = await res.json();
        console.log("API response:", data);

        setUser(data.data.user);

      } catch (error) {
        console.error("Error fetching current user:", error);
      }
    };

    fetchUser();
  }, []);

  const handleSignOut = () => {
  try {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("currentUser");
      window.location.href = "/";
  
  } catch (error) {
    console.error("Error fetching current user:", error);
  }
  }



  return (
      <div className="min-h-screen w-full bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold text-foreground">the manager Dashboard</h1>
            <p className="text-muted-foreground mt-2">Welcome back, {user?.userName}</p>
          </div>
          <form >
          <Link href="/" >
            <button onClick={handleSignOut} className="mx-3">
              Sign out
            </button>
          </Link>
            <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-2">Products</h3>
            <p className="text-3xl font-bold text-primary">0</p>
            <p className="text-sm text-muted-foreground mt-1">Total products</p>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-2">Users</h3>
            <p className="text-3xl font-bold text-primary">1</p>
            <p className="text-sm text-muted-foreground mt-1">Active users</p>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-2">Revenue</h3>
            <p className="text-3xl font-bold text-primary">$0</p>
            <p className="text-sm text-muted-foreground mt-1">This month</p>
          </div>
        </div>
      </div>
      <Menu />
    </div>
  );
}
