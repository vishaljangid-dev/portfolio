import { Hero } from "@/components/sections/Hero";
import { NowWidget } from "@/components/sections/NowWidget";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { LabGrid } from "@/components/sections/LabGrid";
import { WritingTeasers } from "@/components/sections/WritingTeasers";
import { Life } from "@/components/sections/Life";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export default function Home() {
  return (
    <div className="space-y-20">
      <Hero />
      <NowWidget />
      <SelectedWork />
      <LabGrid />
      <WritingTeasers />
      <Life />
      <ClosingCTA index="06" id="contact" />
    </div>
  );
}
