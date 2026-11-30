import type { ServiceCategory } from "./conversion";

interface Service {
  id: ServiceCategory;
  name: string;
  summary: string;
  capabilities: string;
  project: string;
}

export const services: Service[] = [
  {
    id: "websites",
    name: "Web Design",
    summary: "Give customers a clear place to learn what you do and take the next step. I design and build sites that reflect your business and are straightforward to keep current.",
    capabilities: "New sites, redesigns, content management, local search foundations, and online stores.",
    project: "h2o-pros",
  },
  {
    id: "photography",
    name: "Photography",
    summary: "Show the people, spaces, and everyday details that make your business recognizable. Use the images on your site, in listings, and across your social channels.",
    capabilities: "Portraits, spaces, events, and editorial photography for small businesses.",
    project: "evolutionary-blades",
  },
  {
    id: "video",
    name: "Video",
    summary: "Give people a feel for a place, hear from the founder, or see what it’s like to be at an event. I handle production from planning and filming through the final edit.",
    capabilities: "Walkthroughs, interviews, event recaps, and short edits for your website and social channels.",
    project: "prana-eleven",
  },
];
