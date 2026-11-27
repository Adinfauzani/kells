"use client";

import { Column, Line, Logo, Row, Text } from "@once-ui-system/core";
import Link from "next/link";

const footerNav = {
  Productions: [
    { label: "All Productions", href: "#productions" },
    { label: "Featured", href: "#productions" },
    { label: "Coming Soon", href: "#productions" },
  ],
  Shows: [
    { label: "Podcasts", href: "#shows" },
    { label: "Video Series", href: "#shows" },
    { label: "Live Events", href: "#shows" },
  ],
  Company: [
    { label: "About KELL", href: "#about" },
    { label: "Creative Philosophy", href: "#about" },
    { label: "Careers", href: "#contact" },
  ],
  Connect: [
    { label: "Contact Us", href: "#contact" },
    { label: "Collaborate", href: "#contact" },
    { label: "Press Kit", href: "#contact" },
  ],
};

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/kellentertainment",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@kellentertainment",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/@kellentertainment",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 8.5a5.5 5.5 0 0 1 8 5.73" />
        <path d="M8.5 15a5.5 5.5 0 0 1 8-5.73" />
        <path d="M5.5 19.5 6 12" />
        <path d="m18.5 4.5-.5 7.5" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/kellentertainment",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--color-bg)",
        borderTop: "1px solid var(--color-border)",
        padding: "128px var(--container-padding) 48px",
      }}
      role="contentinfo"
    >
      <div className="container">
        <Column gap="xl">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "80px",
            }}
          >
            <Column gap="xl" style={{ maxWidth: "320px" }}>
              <Link
                href="/"
                className="flex items-center"
                aria-label="KELL Entertainment - Home"
                style={{
                  textDecoration: "none",
                  color: "var(--color-text-primary)",
                }}
              >
                <Logo size="xl" />
              </Link>
              <Text
                variant="body-default-m"
                style={{
                  color: "var(--color-text-muted)",
                  lineHeight: "1.7",
                  maxWidth: "280px",
                }}
              >
                Creative media and entertainment studio producing podcasts, video series, and
                immersive digital experiences for modern audiences.
              </Text>
              <Row gap="m">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex items-center justify-center"
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "var(--radius-md)",
                      background: "var(--color-surface)",
                      border: "1px solid var(--color-border)",
                      color: "var(--color-text-muted)",
                      transition: "all var(--transition-fast)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "var(--color-gold)";
                      e.currentTarget.style.borderColor = "var(--color-gold)";
                      e.currentTarget.style.color = "var(--color-bg)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "var(--color-surface)";
                      e.currentTarget.style.borderColor = "var(--color-border)";
                      e.currentTarget.style.color = "var(--color-text-muted)";
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </Row>
            </Column>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                gap: "80px",
                flex: 1,
              }}
            >
              {Object.entries(footerNav).map(([category, links]) => (
                <Column key={category} gap="m" align="start">
                  <Text
                    variant="label-strong-s"
                    style={{
                      color: "var(--color-text-primary)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginBottom: "8px",
                    }}
                  >
                    {category}
                  </Text>
                  {links.map((link, index) => (
                    <Link
                      key={`${category}-${index}`}
                      href={link.href}
                      style={{
                        color: "var(--color-text-muted)",
                        textDecoration: "none",
                        fontFamily: "var(--font-body)",
                        fontSize: "0.9375rem",
                        lineHeight: "1.8",
                        transition: "color var(--transition-fast)",
                        width: "fit-content",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "var(--color-gold)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "var(--color-text-muted)";
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </Column>
              ))}
            </div>
          </div>

          <Column
            gap="xl"
            align="center"
            style={{ paddingTop: "80px", borderTop: "1px solid var(--color-border)" }}
          >
            <Row gap="xl" wrap align="center" style={{ justifyContent: "center" }}>
              <Link
                href="/privacy"
                style={{
                  color: "var(--color-text-muted)",
                  textDecoration: "none",
                  fontFamily: "var(--font-label)",
                  fontSize: "0.8125rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  transition: "color var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--color-gold)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--color-text-muted)";
                }}
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                style={{
                  color: "var(--color-text-muted)",
                  textDecoration: "none",
                  fontFamily: "var(--font-label)",
                  fontSize: "0.8125rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  transition: "color var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--color-gold)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--color-text-muted)";
                }}
              >
                Terms of Service
              </Link>
            </Row>
            <Text variant="label-default-s" style={{ color: "var(--color-text-muted)" }}>
              © {currentYear} KELL Entertainment. All rights reserved.
            </Text>
          </Column>
        </Column>
      </div>
    </footer>
  );
}
