"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Column, Row, Text } from "@once-ui-system/core";

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We immerse ourselves in your world — audience, mission, constraints, and aspirations. No assumptions, only questions.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "We distill insights into a clear creative strategy: format, tone, structure, and distribution. The blueprint for everything that follows.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Scripts, treatments, visual language, sonic identity — we build the complete creative package before recording begins.",
  },
  {
    number: "04",
    title: "Produce",
    description:
      "Full-cycle production in our studio or on location. Direction, recording, editing, sound design, color, motion — all under one roof.",
  },
  {
    number: "05",
    title: "Launch",
    description:
      "Strategic rollout across platforms with optimized assets, metadata, and promotion. We don't just publish — we premiere.",
  },
  {
    number: "06",
    title: "Iterate",
    description:
      "Data-driven refinement. We measure what resonates, learn from audience behavior, and evolve the format each season.",
  },
];

const behindTheScenes = [
  {
    title: "In-House Studio",
    description:
      "Acoustically treated recording spaces, 4K/8K capture, professional lighting grid, and a control room built for remote collaboration.",
  },
  {
    title: "Creative Team",
    description:
      "Writers, directors, editors, sound designers, motion artists, and strategists — each a specialist in their craft.",
  },
  {
    title: "Custom Tooling",
    description:
      "Proprietary workflows for script collaboration, asset management, review cycles, and multi-platform publishing automation.",
  },
];

export function CreativeIdentity() {
  return (
    <section
      id="creative"
      style={{
        background: "var(--color-bg)",
        padding: "clamp(80px, 10vw, 160px) var(--container-padding)",
      }}
      aria-labelledby="creative-heading"
    >
      <div className="container">
        <Column gap="xl" align="start">
          <SectionHeading
            eyebrow="Creative Identity"
            title="How We Make Things That Matter"
            description="Our process isn't a flowchart — it's a philosophy. Six phases, zero shortcuts, and an obsession with the details that separate good from unforgettable."
          />

          <div className="grid-3" style={{ marginTop: "var(--space-xl)" }}>
            {processSteps.map((step, index) => (
              <article
                key={step.number}
                className="card-padding animate-fade-in-up card-hover"
                style={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-xl)",
                  position: "relative",
                  overflow: "hidden",
                  opacity: 0,
                  transform: "translateY(30px)",
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "24px",
                    right: "24px",
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    fontSize: "3rem",
                    lineHeight: "1",
                    letterSpacing: "-0.02em",
                    color: "var(--color-gold)",
                    opacity: 0.1,
                  }}
                >
                  {step.number}
                </div>
                <Row
                  gap="m"
                  align="start"
                  style={{ marginBottom: "24px", position: "relative", zIndex: 1 }}
                >
                  <span
                    style={{
                      padding: "8px 12px",
                      background: "rgba(214, 168, 92, 0.15)",
                      border: "1px solid var(--color-gold)",
                      borderRadius: "var(--radius-full)",
                      fontFamily: "var(--font-label)",
                      fontSize: "0.6875rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--color-gold)",
                    }}
                  >
                    Phase {step.number}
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
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  {step.title}
                </h3>
                <Text
                  variant="body-default-m"
                  style={{
                    color: "var(--color-text-muted)",
                    lineHeight: "1.6",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  {step.description}
                </Text>
              </article>
            ))}
          </div>

          <div
            style={{
              borderTop: "1px solid var(--color-border)",
              paddingTop: "clamp(64px, 8vw, 128px)",
              width: "100%",
              marginTop: "var(--space-2xl)",
            }}
          >
            <SectionHeading
              eyebrow="Behind the Scenes"
              title="Built for Craft, Not Speed"
              description="We invested in the infrastructure that lets creativity flourish without technical compromise."
              align="start"
            />

            <div className="grid-3" style={{ marginTop: "var(--space-xl)" }}>
              {behindTheScenes.map((item, index) => (
                <article
                  key={item.title}
                  style={{
                    display: "flex",
                    gap: "clamp(24px, 4vw, 80px)",
                    padding: "clamp(32px, 4vw, 80px)",
                    background: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-xl)",
                    opacity: 0,
                    transform: "translateY(30px)",
                    animationDelay: `${index * 150}ms`,
                  }}
                  className="animate-fade-in-up card-hover"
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
                      flexShrink: 0,
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-gold)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {item.title === "In-House Studio" && (
                        <>
                          <rect x="2" y="3" width="20" height="14" rx="2" />
                          <path d="M4 8h16" />
                          <circle cx="8" cy="19" r="2" />
                          <circle cx="16" cy="19" r="2" />
                        </>
                      )}
                      {item.title === "Creative Team" && (
                        <>
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </>
                      )}
                      {item.title === "Custom Tooling" && (
                        <>
                          <polyline points="16 18 22 12 16 6" />
                          <polyline points="8 6 2 12 8 18" />
                        </>
                      )}
                    </svg>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h3
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontWeight: 600,
                        fontSize: "1.125rem",
                        lineHeight: "1.3",
                        letterSpacing: "-0.01em",
                        color: "var(--color-text-primary)",
                        marginBottom: "8px",
                      }}
                    >
                      {item.title}
                    </h3>
                    <Text
                      variant="body-default-m"
                      style={{
                        color: "var(--color-text-muted)",
                        lineHeight: "1.6",
                      }}
                    >
                      {item.description}
                    </Text>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Column>
      </div>
    </section>
  );
}
