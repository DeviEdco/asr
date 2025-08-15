import { IconCloud } from "@/components/magicui/icon-cloud";
import { cn } from "@/lib/utils";
import { AnimatedGradientText } from "@/components/magicui/animated-gradient-text";
import { ChevronRight } from "lucide-react";

const slugs = [
  "typescript",
  "javascript",
  "react",
  "html5",
  "css3",
 "Redux",
  "tailwindcss",  
  "express",
  "nextdotjs",
  "prisma",
   "Vite",
  "nodejs",
  "mongodb",
  "postgresql",
  "firebase",
  "nginx",
  "vercel",
"heroku",
  "netlify",
"redis",
"graphql",
  "netlify",
  "docker",
  "git",
"hostinger",
  "github",
  "visualstudiocode",
 
  
];

export function Tech() {
  const images = slugs.map(
    (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`,
  );

  return (
    <div className="relative flex flex-col w-full h-[80vh] md:h-[70vh] size-full items-center justify-center overflow-hidden">
     <AnimatedGradientTextDemo/>
      <IconCloud images={images} />
    </div>
  );
}


export function AnimatedGradientTextDemo() {
  return (
    <div className="group relative mx-auto flex items-center justify-center rounded-full px-4 py-1.5 shadow-[inset_0_-8px_10px_#8fdfff1f] transition-shadow duration-500 ease-out hover:shadow-[inset_0_-5px_10px_#8fdfff3f] ">
      <span
        className={cn(
          "absolute inset-0 block h-full w-full animate-gradient rounded-[inherit] bg-gradient-to-r from-[#ffaa40]/50 via-[#00419B]/50 to-[#ffaa40]/50 bg-[length:300%_100%] p-[1px]",
        )}
        style={{
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "destination-out",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "subtract",
          WebkitClipPath: "padding-box",
        }}
      />
      🎉 <hr className="mx-2 h-4 w-px shrink-0 bg-neutral-500" />
      <AnimatedGradientText className="text-sm font-medium">
         Tech Stack
      </AnimatedGradientText>
      <ChevronRight
        className="ml-1 size-4 stroke-neutral-500 transition-transform
 duration-300 ease-in-out group-hover:translate-x-0.5"
      />
    </div>
  );
}
