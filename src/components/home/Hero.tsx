"use client";

import { Button, Column, Logo, Row, Text } from "@once-ui-system/core";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Hero() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const progress = Math.min(window.scrollY / (window.innerHeight * 0.8), 1);
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        padding: "var(--space-sm) var(--container-padding) var(--space-4xl)",
        background: "var(--color-bg)",
        overflow: "hidden",
      }}
      aria-labelledby="hero-title"
    >
      <div
        className="image-reveal"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      >
        <img
          src="/images/og/home.jpg"
          alt="KELL Entertainment creative studio"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.15,
            filter: "grayscale(100%) contrast(1.2)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, var(--color-bg) 0%, transparent 50%, var(--color-bg) 100%)",
          }}
        />
      </div>

      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "var(--container-max)",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "var(--space-3xl)",
          alignItems: "center",
        }}
      >
        <Column gap="m" align="start" style={{ textAlign: "left" }}>
          <Logo size="xl" style={{ color: "var(--color-gold)" }} />

          <h1
            id="hero-title"
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              fontSize: "clamp(3rem, 6vw, 5.5rem)",
              lineHeight: "1.02",
              letterSpacing: "-0.03em",
              color: "var(--color-text-primary)",
              textWrap: "balance",
              marginBottom: "var(--space-sm)",
            }}
          >
            <span className="animate-reveal-text animate-stagger-1" style={{ display: "block" }}>
              Kell{" "}
              <br />
              <span style={{ color: "var(--color-gold)" }}>Entertainment</span>
            </span>
          </h1>

          <Text
            variant="body-default-l"
            style={{
              color: "var(--color-text-muted)",
              lineHeight: "1.7",
              fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
            }}
            className="animate-fade-in-up animate-stagger-3"
          >
            We craft immersive podcasts, cinematic video series, and boundary-pushing digital
            experiences that resonate with modern audiences.
          </Text>

          <Row gap="m" wrap align="start" className="animate-fade-in-up animate-stagger-4">
            <Button
              id="hero-primary"
              href="#productions"
              variant="primary"
              size="l"
              className="btn-primary"
              style={{
                padding: "1rem 2.5rem",
                fontSize: "0.9375rem",
              }}
            >
              Explore Productions
            </Button>
            <Button
              id="hero-secondary"
              href="#about"
              variant="secondary"
              size="l"
              className="btn-secondary"
              style={{
                padding: "1rem 2.5rem",
                fontSize: "0.9375rem",
              }}
            >
              Discover KELL
            </Button>
          </Row>

          <div
            className="scroll-indicator animate-fade-in animate-stagger-5"
            style={{
              marginTop: "var(--space-2xl)",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "var(--space-sm)",
              opacity: 1 - scrollProgress,
              transform: `translateY(${scrollProgress * 20}px)`,
              transition: "opacity 0.3s ease, transform 0.3s ease",
              pointerEvents: "none",
            }}
            aria-hidden="true"
          >
            <Text
              variant="label-default-s"
              style={{
                color: "var(--color-text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              Scroll to explore
            </Text>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-gold)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </div>
        </Column>

        <div
          className="image-reveal animate-scale-in animate-stagger-3"
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "720px",
            aspectRatio: "16/9",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
            border: "1px solid var(--color-border)",
            boxShadow: "0 40px 80px -20px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(214, 168, 92, 0.1)",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <img
            src="/images/og/home.jpg"
            alt="KELL Entertainment showreel preview"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, transparent 50%, rgba(9, 9, 9, 0.7) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <button
              style={{
                width: "96px",
                height: "96px",
                borderRadius: "var(--radius-full)",
                background: "var(--color-gold)",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 16px 48px rgba(214, 168, 92, 0.4)",
                transition: "transform var(--transition-base), box-shadow var(--transition-base)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 24px 64px rgba(214, 168, 92, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 16px 48px rgba(214, 168, 92, 0.4)";
              }}
              aria-label="Play KELL Entertainment showreel"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ marginLeft: "3px", color: "#090909" }}
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </button>
          </div>
          <div
            style={{
              position: "absolute",
              bottom: "var(--space-lg)",
              left: "var(--space-lg)",
              right: "var(--space-lg)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <Column gap="xs">
              <Text
                variant="label-strong-s"
                style={{
                  color: "var(--color-gold)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Now Playing
              </Text>
              <Text variant="heading-default-m" style={{ color: "var(--color-text-primary)" }}>
                KELL Showreel 2024
              </Text>
            </Column>
            <Text
              variant="body-default-m"
              style={{ color: "var(--color-text-muted)", fontVariantNumeric: "tabular-nums" }}
            >
              2:47
            </Text>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 0 20px var(--color-gold), 0 0 40px rgba(214, 168, 92, 0.4); }
          50% { opacity: 0.6; transform: scale(1.1); box-shadow: 0 0 30px var(--color-gold), 0 0 60px rgba(214, 168, 92, 0.6); }
        }
      `}</style>
    </section>
  );
}
