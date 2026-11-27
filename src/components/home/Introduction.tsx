"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Column, Row, Text } from "@once-ui-system/core";

const philosophyItems = [
  {
    number: "01",
    title: "Story First",
    description:
      "Every project begins with a narrative worth telling. We find the human truth behind each concept and build outward from there.",
  },
  {
    number: "02",
    title: "Craft Over Content",
    description:
      "We reject the factory model. Each production receives the time, attention, and artistic rigor it deserves — no compromises.",
  },
  {
    number: "03",
    title: "Audience Respect",
    description:
      "Modern audiences are discerning. We create work that challenges, rewards, and respects their intelligence and time.",
  },
  {
    number: "04",
    title: "Collaborative Spirit",
    description:
      "The best ideas emerge from dialogue. We partner with creators who share our obsession with excellence.",
  },
];

export function Introduction() {
  return (
    <section
      id="about"
      style={{
        background: "var(--color-bg)",
        padding: "clamp(80px, 10vw, 160px) var(--container-padding)",
      }}
      aria-labelledby="intro-heading"
    >
      <div className="container">
        <Column gap="xl" align="center">
          <SectionHeading
            eyebrow="Brand Introduction"
            title="Where Stories Find Their Stage"
            description="Founded on a simple conviction: the best creative work happens when talented people are given the freedom to pursue excellence without compromise."
            align="center"
          />

          <div className="grid-4" style={{ marginTop: "var(--space-xl)" }}>
            {philosophyItems.map((item, index) => (
              <article
                key={item.number}
                className="card-padding animate-fade-in-up card-hover"
                style={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-xl)",
                  transition: "all var(--transition-base)",
                  opacity: 0,
                  transform: "translateY(30px)",
                  animationDelay: `${index * 150}ms`,
                }}
              >
                <Row gap="m" align="start" style={{ marginBottom: "24px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 700,
                      fontSize: "2.5rem",
                      lineHeight: "1",
                      letterSpacing: "-0.02em",
                      color: "var(--color-gold)",
                      opacity: 0.3,
                    }}
                  >
                    {item.number}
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
              </article>
            ))}
          </div>

          <div
            style={{
              maxWidth: "800px",
              padding: "clamp(48px, 6vw, 128px)",
              background:
                "linear-gradient(135deg, var(--color-surface) 0%, var(--color-elevated) 100%)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-2xl)",
              position: "relative",
              overflow: "hidden",
              marginTop: "var(--space-2xl)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "4px",
                height: "100%",
                background: "linear-gradient(180deg, var(--color-gold), var(--color-gold-deep))",
              }}
            />
            <Column gap="m" align="start">
              <Text
                variant="label-strong-s"
                style={{
                  color: "var(--color-gold)",
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                }}
              >
                Our Commitment
              </Text>
              <Text
                variant="body-default-l"
                style={{
                  color: "var(--color-text-primary)",
                  lineHeight: "1.8",
                  fontSize: "1.125rem",
                }}
              >
                We don't chase trends. We build lasting creative assets — podcasts that become
                weekly rituals, video series that spark conversation, and digital experiences that
                leave an impression. Every production carries our name, and that means something.
              </Text>
            </Column>
          </div>
        </Column>
      </div>
    </section>
  );
}
