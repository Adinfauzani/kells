"use client";

import { Column, Heading, Text } from "@once-ui-system/core";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center" | "end";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  className,
}: SectionHeadingProps) {
  return (
    <Column
      gap="m"
      align={align}
      className={className}
      style={{
        maxWidth: align === "center" ? "720px" : "640px",
        marginLeft: align === "center" ? "auto" : align === "end" ? "auto" : 0,
        marginRight: align === "center" ? "auto" : 0,
      }}
    >
      {eyebrow && (
        <Text
          variant="label-strong-s"
          style={{
            color: "var(--color-gold)",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
          }}
        >
          {eyebrow}
        </Text>
      )}
      <Heading
        variant="heading-strong-xl"
        style={{
          textWrap: "balance",
          lineHeight: "1.05",
          letterSpacing: "-0.02em",
          color: "var(--color-text-primary)",
        }}
      >
        {title}
      </Heading>
      {description && (
        <Text
          variant="body-default-l"
          style={{
            color: "var(--color-text-muted)",
            lineHeight: "1.7",
            maxWidth: "560px",
          }}
        >
          {description}
        </Text>
      )}
    </Column>
  );
}
