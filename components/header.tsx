"use client"

import { Button } from "@/components/ui/button"
import { User, Menu } from "lucide-react"
import { LoginModal } from "@/components/login-modal"
import { ThemeToggle } from "@/components/theme-toggle"
import { useAuth } from "@/components/auth-provider"
import { useState } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"

export function Header() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    window.location.href = "/"
  }

  return (
    <>
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Link href="/">
                <h1 className="text-xl font-bold text-foreground cursor-pointer">
                  actor's<span className="text-primary">corner</span>
                </h1>
              </Link>
              <span className="hidden sm:block text-xs text-muted-foreground uppercase tracking-wider">
                ACTORS AND PERFORMERS
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/dashboard/profile"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Profile
                  </Link>
                  <ThemeToggle />
                  <div className="flex items-center space-x-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-sm">
                        {user.name?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{user.name}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setIsLoginModalOpen(true)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Log In
                  </button>
                  <button
                    onClick={() => setIsLoginModalOpen(true)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Sign up
                  </button>
                  <ThemeToggle />
                  <Button size="sm" variant="ghost" className="text-primary">
                    <User className="h-4 w-4" />
                  </Button>
                </>
              )}
            </nav>

            {/* Mobile Navigation */}
            <div className="flex items-center space-x-2 md:hidden">
              <ThemeToggle />
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Menu className="h-4 w-4" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <nav className="flex flex-col space-y-4 mt-6">
                    {user ? (
                      <>
                        <div className="flex items-center space-x-3 pb-4 border-b border-border">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                              {user.name?.charAt(0) || "U"}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                        <Link
                          href="/dashboard"
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          Dashboard
                        </Link>
                        <Link
                          href="/dashboard/profile"
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          Profile
                        </Link>
                        <Button
                          variant="ghost"
                          onClick={handleLogout}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors justify-start p-0"
                        >
                          Logout
                        </Button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setIsLoginModalOpen(true)
                          }}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
                        >
                          Log In
                        </button>
                        <button
                          onClick={() => {
                            setIsLoginModalOpen(true)
                          }}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
                        >
                          Sign up
                        </button>
                        <Button size="sm" variant="ghost" className="text-primary justify-start">
                          <User className="h-4 w-4 mr-2" />
                          Profile
                        </Button>
                      </>
                    )}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  )
}
