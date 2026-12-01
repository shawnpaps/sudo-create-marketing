export const discoveryCall = {
  label: "Request a discovery call",
  path: "/contact/",
};

export const serviceProjectTypes = {
  websites: "website",
  photography: "photography",
  video: "video",
  "photography-video": "photography-video",
  combined: "website-media",
  apps: "other",
  commerce: "website",
} as const;

export type ServiceCategory = keyof typeof serviceProjectTypes;

export const projectTypes = [
  { value: "website", label: "Website", service: "websites" },
  { value: "photography", label: "Photography", service: "photography" },
  { value: "video", label: "Video", service: "video" },
  { value: "photography-video", label: "Photography + Video", service: "photography-video" },
  { value: "website-media", label: "Website + Photo/Video", service: "combined" },
  { value: "other", label: "Other" },
] as const;

export type ProjectType = (typeof projectTypes)[number]["value"];

const legacyProjectServices = {
  "new-website": "websites",
  "website-redesign": "websites",
  "custom-application": "apps",
  mvp: "apps",
  ecommerce: "commerce",
} as const;

export const projectTypeValues = [...projectTypes.map(({ value }) => value), ...Object.keys(legacyProjectServices)];

export function getProjectService(value: string | null): ServiceCategory | undefined {
  if (value && Object.hasOwn(legacyProjectServices, value)) {
    return legacyProjectServices[value as keyof typeof legacyProjectServices];
  }
  const option = projectTypes.find(({ value: key }) => key === value);
  return option && "service" in option ? option.service : undefined;
}

export function getProjectType(value: string | null): ProjectType | undefined {
  const option = projectTypes.find(({ value: key }) => key === value);
  const service = getProjectService(value);
  return option?.value ?? (service && serviceProjectTypes[service]);
}

export function getService(value: string | null): ServiceCategory | undefined {
  return value && Object.hasOwn(serviceProjectTypes, value) ? value as ServiceCategory : undefined;
}
