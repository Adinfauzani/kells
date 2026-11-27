"use client";

import { Column, Row, Text } from "@once-ui-system/core";
import { useState } from "react";

interface ProductionCardProps {
  title: string;
  category: string;
  year: string;
  image: string;
  description?: string;
  featured?: boolean;
  link?: string;
}

export function ProductionCard({
  title,
  category,
  year,
  image,
  description,
  featured = false,
  link,
}: ProductionCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      className="card-hover image-reveal"
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-xl)",
        overflow: "hidden",
        transition: "all var(--transition-base)",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: featured ? "16/9" : "4/3",
          overflow: "hidden",
        }}
      >
        <img
          src={image}
          alt={title}
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: isHovered ? "scale(1.05)" : "scale(1)",
            transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, transparent 40%, rgba(9, 9, 9, 0.9) 100%)",
            opacity: isHovered ? 1 : 0.8,
            transition: "opacity var(--transition-base)",
          }}
        />
        {featured && (
          <div
            style={{
              position: "absolute",
              top: "24px",
              left: "24px",
              padding: "8px 12px",
              background: "rgba(9, 9, 9, 0.8)",
              border: "1px solid var(--color-gold)",
              borderRadius: "var(--radius-full)",
              fontFamily: "var(--font-label)",
              fontSize: "0.6875rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--color-gold)",
              backdropFilter: "blur(10px)",
            }}
          >
            Featured
          </div>
        )}
        <div
          style={{
            position: "absolute",
            bottom: "24px",
            left: "24px",
            right: "24px",
            opacity: isHovered ? 1 : 0,
            transform: isHovered ? "translateY(0)" : "translateY(20px)",
            transition: "all var(--transition-base)",
          }}
        >
          <Row gap="s" align="center" style={{ flexWrap: "wrap" }}>
            <span
              style={{
                padding: "8px 12px",
                background: "rgba(214, 168, 92, 0.15)",
                border: "1px solid var(--color-gold)",
                borderRadius: "var(--radius-full)",
                fontFamily: "var(--font-label)",
                fontSize: "0.6875rem",
                fontWeight: 500,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: "var(--color-gold)",
              }}
            >
              {category}
            </span>
            <span
              style={{
                fontFamily: "var(--font-label)",
                fontSize: "0.75rem",
                fontWeight: 400,
                color: "var(--color-text-muted)",
              }}
            >
              {year}
            </span>
          </Row>
        </div>
      </div>

      <div
        style={{
          padding: featured ? "clamp(48px, 6vw, 80px)" : "clamp(32px, 4vw, 48px)",
        }}
      >
        <Row gap="s" align="center" style={{ marginBottom: "12px", flexWrap: "wrap" }}>
          <span
            style={{
              padding: "8px 12px",
              background: "var(--color-elevated)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-full)",
              fontFamily: "var(--font-label)",
              fontSize: "0.6875rem",
              fontWeight: 500,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: "var(--color-text-muted)",
            }}
          >
            {category}
          </span>
          <span
            style={{
              fontFamily: "var(--font-label)",
              fontSize: "0.75rem",
              fontWeight: 400,
              color: "var(--color-text-muted)",
            }}
          >
            {year}
          </span>
        </Row>

        <h3
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 700,
            fontSize: featured ? "clamp(1.25rem, 2vw, 1.5rem)" : "1.125rem",
            lineHeight: "1.2",
            letterSpacing: "-0.01em",
            color: "var(--color-text-primary)",
            marginBottom: "12px",
            transition: "color var(--transition-fast)",
          }}
        >
          {link ? (
            <a
              href={link}
              style={{
                color: "inherit",
                textDecoration: "none",
                transition: "color var(--transition-fast)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--color-gold)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--color-text-primary)";
              }}
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>

        {description && (
          <Text
            variant="body-default-m"
            style={{
              color: "var(--color-text-muted)",
              lineHeight: "1.6",
            }}
          >
            {description}
          </Text>
        )}

        {link && (
          <div style={{ marginTop: "24px" }}>
            <a
              href={link}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: "var(--color-gold)",
                textDecoration: "none",
                fontFamily: "var(--font-label)",
                fontWeight: 500,
                fontSize: "0.8125rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                transition: "gap var(--transition-fast)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.gap = "12px";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.gap = "8px";
              }}
            >
              View Production
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
