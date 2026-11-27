"use client";

import { ProductionCard } from "@/components/ui/ProductionCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Column, Row, Text } from "@once-ui-system/core";

const featuredProductions = [
  {
    title: "Midnight Frequencies",
    category: "Podcast Series",
    year: "2024",
    image: "/images/og/home.jpg",
    description:
      "A weekly deep-dive into the unseen forces shaping culture, technology, and human behavior. Hosted by award-winning journalist Maya Chen.",
    featured: true,
  },
  {
    title: "Neon District",
    category: "Video Series",
    year: "2024",
    image: "/images/og/home.jpg",
    description:
      "An 8-episode cyber-noir anthology exploring identity in a hyperconnected future. Produced in partnership with Studio Vortex.",
    featured: false,
  },
  {
    title: "The Archive",
    category: "Documentary",
    year: "2023",
    image: "/images/og/home.jpg",
    description:
      "Three-part documentary series uncovering lost creative movements of the early digital age. Winner: Best Series - Digital Arts Festival.",
    featured: false,
  },
  {
    title: "Signal Lost",
    category: "Audio Drama",
    year: "2023",
    image: "/images/og/home.jpg",
    description:
      "Immersive 12-episode sci-fi thriller told entirely through recovered audio logs. Innovative spatial audio design.",
    featured: false,
  },
];

export function FeaturedProductions() {
  return (
    <section
      id="productions"
      style={{
        background: "var(--color-bg)",
        padding: "160px var(--container-padding)",
      }}
      aria-labelledby="productions-heading"
    >
      <div className="container">
        <Column gap="xl" align="start">
          <SectionHeading
            eyebrow="Featured Productions"
            title="Work That Speaks Volumes"
            description="A curated selection of our most ambitious projects. Each production represents months of research, writing, recording, and refinement."
          />

          <div className="grid-4">
            {featuredProductions.map((production) => (
              <ProductionCard
                key={production.title}
                title={production.title}
                category={production.category}
                year={production.year}
                image={production.image}
                description={production.description}
                featured={production.featured}
              />
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "80px" }}>
            <a
              href="#productions"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                color: "var(--color-gold)",
                textDecoration: "none",
                fontFamily: "var(--font-label)",
                fontWeight: 500,
                fontSize: "0.875rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                padding: "24px 48px",
                border: "1px solid var(--color-gold)",
                borderRadius: "var(--radius-md)",
                transition: "all var(--transition-base)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(214, 168, 92, 0.1)";
                e.currentTarget.style.gap = "24px";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.gap = "12px";
              }}
            >
              View All Productions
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
        </Column>
      </div>
    </section>
  );
}
