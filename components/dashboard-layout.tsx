"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Home,
  ShoppingCart,
  Package,
  Shirt,
  Store,
  MoreHorizontal,
  Search,
  Globe,
  Bell,
  ChevronLeft,
  Menu,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-background">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform border-r border-border bg-card transition-transform duration-200 ease-in-out lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between border-b border-border px-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center">
                <svg viewBox="0 0 24 24" className="h-8 w-8">
                  <path fill="#FF6B6B" d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path fill="#4ECDC4" d="M2 17l10 5 10-5-10-5-10 5z" />
                  <path fill="#FFE66D" d="M2 12l10 5 10-5-10-5-10 5z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-foreground">PRINTFUL</span>
            </div>
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-4">
            <NavItem icon={Home} label="Home" active />
            <NavItem icon={ShoppingCart} label="Orders" />
            <NavItem icon={Package} label="Product catalog" />
            <NavItem icon={Shirt} label="My products" />
            <NavItem icon={Store} label="Stores" />
            <NavItem icon={MoreHorizontal} label="More" />
          </nav>

          {/* Collapse button */}
          <div className="hidden border-t border-border p-3 lg:block">
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Collapse
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header className="sticky top-0 z-30 border-b border-border bg-card">
          <div className="flex h-16 items-center gap-4 px-4 sm:px-6">
            {/* Mobile menu button */}
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>

            {/* Search */}
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input type="search" placeholder="Search Printful" className="w-full pl-10" />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <Globe className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Button variant="ghost" className="hidden gap-2 sm:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                  <span className="text-sm font-medium">S</span>
                </div>
                <span className="text-sm">sokheng</span>
              </Button>
              <Button className="bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white">New order</Button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}

interface NavItemProps {
  icon: React.ElementType
  label: string
  active?: boolean
}

function NavItem({ icon: Icon, label, active }: NavItemProps) {
  return (
    <button
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        active ? "bg-[#FF3B30] text-white" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
      )}
    >
      <Icon className="h-5 w-5" />
      {label}
    </button>
  )
}
