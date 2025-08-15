import { Ripple } from "@/components/magicui/ripple";
import { WordRotate } from "@/components/magicui/word-rotate";

export function HeroSection() {
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden rounded-lg  bg-background">
      <div className="z-10 whitespace-pre-wrap text-center text-5xl font-medium tracking-tighter text-white">
        <WordRotate words={["Aditya Singh Rawat", "Full Stack","AI","Web Developer"]} />
      </div>
      <Ripple />
    </div>
  );
}