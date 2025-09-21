'use client'
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { useState,useEffect } from 'react'

export function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  useEffect(() => {
    // Access localStorage only in the client-side
    if (typeof window !== 'undefined') {
      const loginStatus = localStorage.getItem("login");
      setIsLoggedIn(loginStatus === "true");
    }
  }, []);
  const onLogOut = async () => {
    if(confirm("Are You Sure You Want to Log Out /n Logging Out Will Clear All Your Data")){
    localStorage.clear()
    setIsLoggedIn(false);
    alert("Logged Out Succesfully")
    }else{
      alert("Logging Out Cancelled By User")
    }
  }
  return (
    <header className="border-b bg-background">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-primary">
          Renterhouse.com
        </Link>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <Link  href={isLoggedIn ? "/buy" : "/login"} className="hover:text-primary">
                Buy
              </Link>
            </li>
            <li>
              <Link href={isLoggedIn ? "/rent" : "/login"} className="hover:text-primary">
                Rent
              </Link>
            </li>
            <li>
              <Link  href={isLoggedIn ? "/sell" : "/login"} className="hover:text-primary">
                Sell
              </Link>
            </li>
            <li>
              <Link  href={isLoggedIn ? "/dashboard" : "/login"} className="hover:text-primary">
                Dashboard
              </Link>
            </li>
            <li>
            <Button asChild variant="outline">
            {isLoggedIn ? (
              <Link href="/" onClick={onLogOut}>Logout</Link>
            ) : (
              <Link href="/login">Login</Link>
            )}
          </Button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
