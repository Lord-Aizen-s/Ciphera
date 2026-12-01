"use client"

import { Lock, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/providers/auth-provider"
import { CipheraBrand } from "@/components/ciphera-brand"

export function MobileHeader() {
  const { logout, lock, profile } = useAuth()
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border/80 bg-background/90 px-4 py-3 backdrop-blur-xl md:hidden">
      <CipheraBrand compact />
      <div className="flex items-center gap-1">
        {profile?.appLockPinHash && (
          <Button variant="ghost" size="icon" onClick={lock} aria-label="Lock app">
            <Lock className="size-4" aria-hidden />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => void logout()}
          aria-label="Sign out"
        >
          <LogOut className="size-4" aria-hidden />
        </Button>
      </div>
    </header>
  )
}
