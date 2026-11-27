"use client";

import { Column, Row, Text } from "@once-ui-system/core";
import { useState } from "react";

interface VideoCardProps {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  duration?: string;
}

export function VideoCard({
  id,
  title,
  description,
  thumbnail,
  publishedAt,
  duration,
}: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <article
      className="card-hover image-reveal"
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        transition: "all var(--transition-base)",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16/9",
          overflow: "hidden",
        }}
      >
        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: isHovered ? "scale(1.03)" : "scale(1)",
            transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, transparent 50%, rgba(9, 9, 9, 0.8) 100%)",
            opacity: isHovered ? 1 : 0.6,
            transition: "opacity var(--transition-base)",
          }}
        />
        {duration && (
          <div
            style={{
              position: "absolute",
              bottom: "12px",
              right: "12px",
              padding: "8px 12px",
              background: "rgba(9, 9, 9, 0.9)",
              borderRadius: "var(--radius-sm)",
              fontFamily: "var(--font-label)",
              fontSize: "0.6875rem",
              fontWeight: 500,
              color: "var(--color-text-primary)",
              backdropFilter: "blur(10px)",
            }}
          >
            {duration}
          </div>
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: isHovered ? 1 : 0,
            transition: "opacity var(--transition-base)",
          }}
        >
          <button
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "var(--radius-full)",
              background: "var(--color-gold)",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: isHovered ? "scale(1)" : "scale(0.9)",
              transition: "transform var(--transition-base), box-shadow var(--transition-base)",
              boxShadow: "0 8px 32px rgba(214, 168, 92, 0.4)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(214, 168, 92, 0.5)";
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(214, 168, 92, 0.4)";
              e.currentTarget.style.transform = "scale(1)";
            }}
            aria-label={`Play ${title}`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ marginLeft: "2px", color: "#090909" }}
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </button>
        </div>
      </div>

      <div style={{ padding: "24px" }}>
        <Text
          variant="label-default-s"
          style={{
            color: "var(--color-text-muted)",
            marginBottom: "8px",
          }}
        >
          {formatDate(publishedAt)}
        </Text>

        <h3
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "1rem",
            lineHeight: "1.4",
            letterSpacing: "-0.01em",
            color: "var(--color-text-primary)",
            marginBottom: "8px",
            transition: "color var(--transition-fast)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {title}
        </h3>

        <Text
          variant="body-default-s"
          style={{
            color: "var(--color-text-muted)",
            lineHeight: "1.5",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {description}
        </Text>
      </div>
    </article>
  );
}
