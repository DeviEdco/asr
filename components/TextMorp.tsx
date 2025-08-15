import { MorphingText } from "@/components/magicui/morphing-text";

const texts = [
 "My",
 "Projects"
];

export function TextMorph() {
  return <MorphingText texts={texts} />;
}
