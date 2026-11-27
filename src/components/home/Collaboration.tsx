"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button, Column, Grid, Row, Text } from "@once-ui-system/core";

const collaborationTypes = [
  {
    title: "Brand Partnerships",
    description:
      "Co-create original series, branded podcasts, or video content that aligns with your values and reaches the right audience.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Creator Collaborations",
    description:
      "Partner with our shows for guest appearances, cross-promotion, or joint productions that amplify both audiences.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Production Services",
    description:
      "Hire our studio, team, and equipment for your projects — from single episodes to full series production.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M4 8h16" />
        <circle cx="8" cy="19" r="2" />
        <circle cx="16" cy="19" r="2" />
      </svg>
    ),
  },
  {
    title: "Talent Development",
    description:
      "We mentor emerging creators through fellowships, workshops, and residency programs. Invest in the next generation.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
];

export function Collaboration() {
  return (
    <section
      id="contact"
      style={{
        background: "var(--color-surface)",
        padding: "clamp(80px, 10vw, 160px) var(--container-padding)",
      }}
      aria-labelledby="collab-heading"
    >
      <div className="container">
        <Column gap="xl" align="center">
          <SectionHeading
            eyebrow="Collaboration"
            title="Let's Build Something Together"
            description="We partner with brands, creators, and organizations who share our commitment to craft. Four ways to work with us."
            align="center"
          />

          <div className="grid-4" style={{ marginTop: "var(--space-xl)" }}>
            {collaborationTypes.map((type, index) => (
              <article
                key={type.title}
                className="card-padding animate-fade-in-up card-hover"
                style={{
                  background: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-xl)",
                  textAlign: "center",
                  transition: "all var(--transition-base)",
                  opacity: 0,
                  transform: "translateY(30px)",
                  animationDelay: `${index * 150}ms`,
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "var(--radius-lg)",
                    background: "rgba(214, 168, 92, 0.15)",
                    border: "1px solid var(--color-gold)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                    color: "var(--color-gold)",
                  }}
                >
                  {type.icon}
                </div>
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
                  {type.title}
                </h3>
                <Text
                  variant="body-default-m"
                  style={{
                    color: "var(--color-text-muted)",
                    lineHeight: "1.6",
                    marginBottom: "48px",
                  }}
                >
                  {type.description}
                </Text>
                <a
                  href="#contact"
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
                  Start a Conversation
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
              </article>
            ))}
          </div>

          <div
            style={{
              marginTop: "clamp(64px, 8vw, 128px)",
              padding: "clamp(48px, 6vw, 128px)",
              background: "linear-gradient(135deg, var(--color-bg) 0%, var(--color-elevated) 100%)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-2xl)",
              textAlign: "center",
              maxWidth: "720px",
              width: "100%",
            }}
          >
            <Text
              variant="label-strong-s"
              style={{
                color: "var(--color-gold)",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                marginBottom: "24px",
              }}
            >
              Ready to Start?
            </Text>
            <Text
              variant="body-default-l"
              style={{
                color: "var(--color-text-primary)",
                lineHeight: "1.7",
                marginBottom: "clamp(40px, 5vw, 80px)",
              }}
            >
              Have a project in mind? A question about our process? Just want to say hello? We read
              every message.
            </Text>
            <Row gap="m" wrap align="center" style={{ justifyContent: "center" }}>
              <Button
                id="collab-primary"
                href="mailto:hello@kellentertainment.com"
                variant="primary"
                size="l"
                className="btn-primary"
                style={{ padding: "1rem 2.5rem", fontSize: "0.9375rem" }}
              >
                Email Us
              </Button>
              <Button
                id="collab-secondary"
                href="#contact"
                variant="secondary"
                size="l"
                className="btn-secondary"
                style={{ padding: "1rem 2.5rem", fontSize: "0.9375rem" }}
              >
                Schedule a Call
              </Button>
            </Row>
          </div>
        </Column>
      </div>
    </section>
  );
}
