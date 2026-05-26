/** Simple Icons CDN slugs — https://cdn.simpleicons.org/{slug}/00D4FF */
export type TechLogoEntry = {
  name: string;
  slug?: string;
};

export const pdTechGroups: { label: string; items: TechLogoEntry[] }[] = [
  {
    label: "Design",
    items: [
      { name: "Figma", slug: "figma" },
      { name: "FigJam", slug: "figma" },
      { name: "Adobe CC", slug: "adobe" },
      { name: "Principle" },
      { name: "After Effects", slug: "adobeaftereffects" },
      { name: "Spline" },
    ],
  },
  {
    label: "Research",
    items: [
      { name: "Dovetail" },
      { name: "Maze" },
      { name: "UserTesting" },
      { name: "Optimal Workshop" },
      { name: "Hotjar", slug: "hotjar" },
      { name: "Amplitude", slug: "amplitude" },
    ],
  },
  {
    label: "Prototyping",
    items: [
      { name: "Framer", slug: "framer" },
      { name: "ProtoPie" },
      { name: "HTML prototypes", slug: "html5" },
      { name: "Storybook", slug: "storybook" },
      { name: "Lottie", slug: "airbnb" },
      { name: "React", slug: "react" },
    ],
  },
  {
    label: "Design Systems",
    items: [
      { name: "Tokens Studio", slug: "figma" },
      { name: "Storybook", slug: "storybook" },
      { name: "Zeroheight" },
      { name: "Supernova" },
      { name: "Style Dictionary", slug: "json" },
      { name: "Chromatic", slug: "storybook" },
    ],
  },
];

export { techLogoUrl } from "@/lib/we-tech-logos";
