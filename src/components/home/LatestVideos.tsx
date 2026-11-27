"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoCard } from "@/components/ui/VideoCard";
import { type YouTubeVideo, getLatestVideos } from "@/lib/youtube";
import { Button, Column, Row, Skeleton, Text } from "@once-ui-system/core";
import { useEffect, useState } from "react";

export function LatestVideos() {
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function fetchVideos() {
      try {
        setLoading(true);
        const data = await getLatestVideos(6);
        if (mounted) {
          setVideos(data);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setError("Failed to load videos. Please try again later.");
          console.error("YouTube API error:", err);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchVideos();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section
      id="videos"
      style={{
        background: "var(--color-bg)",
        padding: "160px var(--container-padding)",
      }}
      aria-labelledby="videos-heading"
    >
      <div className="container">
        <Column gap="xl" align="start">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: "24px",
              width: "100%",
            }}
          >
            <SectionHeading
              eyebrow="Latest Videos"
              title="Fresh From Our Channel"
              description="New episodes, behind-the-scenes, and exclusive content dropped weekly."
            />
            <a
              href="https://youtube.com/@kellentertainment"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: "var(--color-gold)",
                textDecoration: "none",
                fontFamily: "var(--font-label)",
                fontWeight: 500,
                fontSize: "0.875rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                padding: "12px 24px",
                border: "1px solid var(--color-gold)",
                borderRadius: "var(--radius-md)",
                transition: "all var(--transition-base)",
                marginTop: "48px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(214, 168, 92, 0.1)";
                e.currentTarget.style.gap = "12px";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.gap = "8px";
              }}
            >
              View on YouTube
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
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>

          {loading ? (
            <div className="grid-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <article
                  key={i}
                  style={{
                    background: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-lg)",
                    overflow: "hidden",
                  }}
                >
                  <Skeleton
                    style={{
                      width: "100%",
                      aspectRatio: "16/9",
                      background:
                        "linear-gradient(90deg, var(--color-elevated) 25%, var(--color-border) 50%, var(--color-elevated) 75%)",
                      backgroundSize: "200% 100%",
                      animation: "shimmer 1.5s infinite",
                    }}
                  />
                  <div style={{ padding: "24px" }}>
                    <Skeleton
                      style={{ width: "60%", height: "1rem", borderRadius: "var(--radius-sm)" }}
                    />
                    <Skeleton
                      style={{
                        width: "80%",
                        height: "1rem",
                        borderRadius: "var(--radius-sm)",
                        marginTop: "12px",
                      }}
                    />
                    <Skeleton
                      style={{
                        width: "100%",
                        height: "1rem",
                        borderRadius: "var(--radius-sm)",
                        marginTop: "12px",
                      }}
                    />
                  </div>
                </article>
              ))}
            </div>
          ) : error ? (
            <div
              style={{
                textAlign: "center",
                padding: "128px 80px",
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-xl)",
              }}
            >
              <Text
                variant="heading-default-m"
                style={{ color: "var(--color-text-primary)", marginBottom: "12px" }}
              >
                Unable to Load Videos
              </Text>
              <Text
                variant="body-default-m"
                style={{
                  color: "var(--color-text-muted)",
                  marginBottom: "48px",
                  maxWidth: "400px",
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                {error}
              </Text>
              <Button
                id="retry-videos"
                variant="primary"
                size="m"
                className="btn-primary"
                onClick={() => window.location.reload()}
              >
                Try Again
              </Button>
            </div>
          ) : videos.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "128px 80px",
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-xl)",
              }}
            >
              <Text
                variant="heading-default-m"
                style={{ color: "var(--color-text-primary)", marginBottom: "12px" }}
              >
                No Videos Yet
              </Text>
              <Text
                variant="body-default-m"
                style={{
                  color: "var(--color-text-muted)",
                  marginBottom: "48px",
                  maxWidth: "400px",
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                We're working on something new. Check back soon for our latest releases.
              </Text>
              <a
                href="https://youtube.com/@kellentertainment"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "var(--color-gold)",
                  textDecoration: "none",
                  fontFamily: "var(--font-label)",
                  fontWeight: 500,
                  fontSize: "0.875rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                Subscribe on YouTube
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
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          ) : (
            <div className="grid-3">
              {videos.map((video) => (
                <VideoCard
                  key={video.id}
                  id={video.id}
                  title={video.title}
                  description={video.description}
                  thumbnail={video.thumbnail}
                  publishedAt={video.publishedAt}
                />
              ))}
            </div>
          )}
        </Column>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </section>
  );
}
