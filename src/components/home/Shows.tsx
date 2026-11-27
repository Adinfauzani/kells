"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Column, Row, Text } from "@once-ui-system/core";

const shows = [
  {
    title: "Off the Record",
    category: "Weekly Podcast",
    description:
      "Candid conversations with creators, founders, and cultural architects about the work that matters.",
    episodes: 47,
    status: "Active",
    image: "/images/og/home.jpg",
    schedule: "New episodes every Tuesday",
  },
  {
    title: "Frame by Frame",
    category: "Video Essay Series",
    description:
      "Visual analysis of cinema, design, and digital culture through the lens of craft and intention.",
    episodes: 23,
    status: "Season 2",
    image: "/images/og/home.jpg",
    schedule: "Bi-weekly releases",
  },
  {
    title: "Studio Sessions",
    category: "Live Stream",
    description:
      "Real-time creative process streams — writing, recording, editing, and the messy middle of making things.",
    episodes: 156,
    status: "Weekly",
    image: "/images/og/home.jpg",
    schedule: "Every Thursday 7PM PST",
  },
  {
    title: "The Brief",
    category: "Short-form Series",
    description:
      "60-second insights on creative business, audience building, and the economics of independent media.",
    episodes: 89,
    status: "Active",
    image: "/images/og/home.jpg",
    schedule: "Daily on social",
  },
];

export function Shows() {
  return (
    <section
      id="shows"
      style={{
        background: "var(--color-surface)",
        padding: "clamp(80px, 10vw, 160px) var(--container-padding)",
      }}
      aria-labelledby="shows-heading"
    >
      <div className="container">
        <Column gap="xl" align="start">
          <SectionHeading
            eyebrow="Shows & Programs"
            title="Your Weekly Creative Ritual"
            description="Consistent, quality programming across formats. From deep-dive conversations to visual essays, our shows build community around craft."
          />

          <div className="grid-4">
            {shows.map((show, index) => (
              <article
                key={show.title}
                style={{
                  background: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  transition: "all var(--transition-base)",
                  opacity: 0,
                  transform: "translateY(30px)",
                  animationDelay: `${index * 150}ms`,
                }}
                className="animate-fade-in-up card-hover"
              >
                <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden" }}>
                  <img
                    src={show.image}
                    alt={show.title}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, transparent 60%, rgba(9, 9, 9, 0.9) 100%)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "24px",
                      left: "24px",
                      right: "24px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        padding: "8px 12px",
                        background: "var(--color-gold)",
                        borderRadius: "var(--radius-full)",
                        fontFamily: "var(--font-label)",
                        fontSize: "0.625rem",
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        color: "var(--color-bg)",
                      }}
                    >
                      {show.status}
                    </span>
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      bottom: "24px",
                      left: "24px",
                      right: "24px",
                    }}
                  >
                    <Text
                      variant="label-default-s"
                      style={{ color: "var(--color-text-muted)", marginBottom: "8px" }}
                    >
                      {show.schedule}
                    </Text>
                  </div>
                </div>

                <div style={{ padding: "clamp(32px, 4vw, 48px)" }}>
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
                      {show.category}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-label)",
                        fontSize: "0.75rem",
                        fontWeight: 400,
                        color: "var(--color-text-muted)",
                      }}
                    >
                      {show.episodes} Episodes
                    </span>
                  </Row>

                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 600,
                      fontSize: "1.25rem",
                      lineHeight: "1.3",
                      letterSpacing: "-0.01em",
                      color: "var(--color-text-primary)",
                      marginBottom: "12px",
                    }}
                  >
                    {show.title}
                  </h3>

                  <Text
                    variant="body-default-m"
                    style={{
                      color: "var(--color-text-muted)",
                      lineHeight: "1.6",
                      marginBottom: "24px",
                    }}
                  >
                    {show.description}
                  </Text>

                  <a
                    href="#shows"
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
                    Watch / Listen
                    <svg
                      width="14"
                      height="14"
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
              </article>
            ))}
          </div>
        </Column>
      </div>
    </section>
  );
}
