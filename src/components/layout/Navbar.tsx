"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Productions", href: "#productions" },
  { label: "Shows", href: "#shows" },
  { label: "Videos", href: "#videos" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: "transparent",
        backdropFilter: "none",
        borderBottom: "none",
      }}
    >
      <div className="container" style={{ height: "var(--nav-height)" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "100%",
            padding: "0 24px",
          }}
        >
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
            }}
          >
            <Image
              src="/Kell.svg"
              alt="KELL Entertainment"
              width={60}
              height={60}
              style={{ display: "block" }}
            />
          </Link>
          <nav
            className="hidden md:flex"
            style={{
              position: "static",
              transform: "none",
              opacity: 1,
              visibility: "visible",
              background: "transparent",
              padding: 0,
              border: "none",
            }}
            aria-label="Main navigation"
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative"
                  style={{
                    color: "var(--color-text-muted)",
                    textDecoration: "none",
                    fontFamily: "var(--font-label)",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    transition: "color var(--transition-fast)",
                    padding: "10px 20px",
                    borderRadius: "var(--radius-full)",
                    position: "relative",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--color-text-primary)";
                    e.currentTarget.style.background = "rgba(214, 168, 92, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--color-text-muted)";
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}