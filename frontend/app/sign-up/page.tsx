

"use client"

import type React from "react"


import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function SignUpPage() {
  const [email, setEmail] = useState("")
  const [userName, setUserName] = useState("")
  const [role, setRole] = useState("")
  const [password, setPassword] = useState("")

  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)


    if (password.length < 6) {
      setError("Password must be at least 6 characters long")
      setIsLoading(false)
      return
    }



    try {
      const res = await fetch(`http://localhost:7000/api/v1/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({email, password, userName, role}),
      });
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem("currentUser", JSON.stringify(data.data.user));
        localStorage.setItem("accessToken", data.data.accessToken);
        router.push("/dashboard");
      } else {
        setError(data.message || "register failed");
      }
    } catch (err) {
      setError("Something went wrong");
      console.log(err);
      
    }    finally {
      setIsLoading(false)
    }
  }

    
    
    


  return (
    <div className="min-h-screen w-full from-background to-secondary flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-md">
        <div className="space-y-6">
          {/* Logo/Brand Section */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-semibold text-foreground">ProductHub</h1>
            <p className="text-sm text-muted-foreground">Get started managing products</p>
          </div>

          {/* Sign Up Card */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="space-y-3 pb-6">
              <CardTitle className="text-2xl">Create account</CardTitle>
              <CardDescription className="text-base">Sign up to get started with ProductHub</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSignUp} className="space-y-5">
                 <div className="space-y-2">
                  <Label htmlFor="userName" className="text-sm font-medium">
                  userName
                  </Label>
                  <Input
                    id="userName"
                    type="text"
                    placeholder="mehulpal"
                    required
                    disabled={isLoading}
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="h-10 border-border focus:ring-2 focus:ring-primary/20"
                  />
                </div>



                 <div className="space-y-2">
                  <Label htmlFor="role" className="text-sm font-medium">
                    role
                  </Label>
                  <Input
                    id="role"
                    type="text"
                    placeholder="shopkeeper or manager"
                    required
                    disabled={isLoading}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="h-10 border-border focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                {/* Email Input */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    disabled={isLoading}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10 border-border focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="At least 6 characters"
                    required
                    disabled={isLoading}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-10 border-border focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div className="rounded-md bg-destructive/10 p-3 border border-destructive/20">
                    <p className="text-sm text-destructive font-medium">{error}</p>
                  </div>
                )}

                {/* Submit Button */}
                <Button type="submit" className="w-full h-10 font-medium text-base" disabled={isLoading}>
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                      Creating account...
                    </div>
                  ) : (
                    "Create account"
                  )}
                </Button>
              </form>

              {/* Login Link */}
              <div className="mt-6 text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  href="/"
                  className="font-medium text-primary hover:underline underline-offset-4 transition-colors"
                >
                  Sign in
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Footer Info */}
          <p className="text-xs text-center text-muted-foreground px-4">
            By creating an account, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  )
}
