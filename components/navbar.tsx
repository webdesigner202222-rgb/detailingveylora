"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            APEX
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-10 md:flex">
            <Link
              href="#uslugi"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Usługi
            </Link>
            <Link
              href="#cennik"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Cennik
            </Link>
            <Link
              href="#kontakt"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Kontakt
            </Link>
            <Link
              href="#kontakt"
              className="bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Umów wizytę →
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="border-t border-border pb-6 md:hidden">
            <div className="flex flex-col gap-4 pt-6">
              <Link
                href="#uslugi"
                className="text-sm text-muted-foreground"
                onClick={() => setIsOpen(false)}
              >
                Usługi
              </Link>
              <Link
                href="#cennik"
                className="text-sm text-muted-foreground"
                onClick={() => setIsOpen(false)}
              >
                Cennik
              </Link>
              <Link
                href="#kontakt"
                className="text-sm text-muted-foreground"
                onClick={() => setIsOpen(false)}
              >
                Kontakt
              </Link>
              <Link
                href="#kontakt"
                className="mt-2 bg-foreground px-5 py-2.5 text-center text-sm font-medium text-background"
                onClick={() => setIsOpen(false)}
              >
                Umów wizytę →
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
