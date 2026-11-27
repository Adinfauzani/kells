"use client";

import { Collaboration } from "@/components/home/Collaboration";
import { CreativeIdentity } from "@/components/home/CreativeIdentity";
import { FeaturedProductions } from "@/components/home/FeaturedProductions";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { LatestVideos } from "@/components/home/LatestVideos";
import { Shows } from "@/components/home/Shows";

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedProductions />
      <Shows />
      <LatestVideos />
      <CreativeIdentity />
      <Collaboration />
    </>
  );
}
