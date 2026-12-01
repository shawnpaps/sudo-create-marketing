import type { ServiceCategory } from "./conversion";

interface Service {
  id: ServiceCategory;
  name: string;
  summary: string;
  capabilities: string;
  project: string;
  path: string;
}

export const services: Service[] = [
  {
    id: "photography",
    name: "Commercial & Brand Photography",
    summary: "Show the people, spaces, and details that make your business recognizable. Original images for your website, listings, campaigns, and social channels.",
    capabilities: "Brand portraits, working environments, spaces, and the work you do every day.",
    project: "evolutionary-blades",
    path: "/services/brand-photography/",
  },
  {
    id: "photography-video",
    name: "Event Photography & Videography",
    summary: "Bring people into the room, on stage, and behind the scenes. Book stills, a recap film, or photography and video together for your event or live show.",
    capabilities: "Festivals, community events, live music, and coverage for brands and venues.",
    project: "tampa-bay-coffee-and-arts-festival",
    path: "/services/event-photography-videography/",
  },
  {
    id: "video",
    name: "Brand Video",
    summary: "Give people a feel for a place, hear from the founder, or see your business in motion. I handle planning, filming, and the final edit.",
    capabilities: "Promotional films, property walkthroughs, interviews, and short edits for your website and social channels.",
    project: "prana-eleven",
    path: "/videos/",
  },
  {
    id: "websites",
    name: "Web Design",
    summary: "Give your photography and video a home that helps customers take the next step. I design and build sites that reflect your business and are straightforward to keep current.",
    capabilities: "New sites, redesigns, content management, local search foundations, and online stores. Custom builds can be scoped alongside a website project.",
    project: "h2o-pros",
    path: "/services/#websites",
  },
];
