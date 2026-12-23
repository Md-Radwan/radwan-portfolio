import data from "@/data/data.json";

export function getProjectBySlug(slug) {
  return data.projects?.find((project) => project.slug === slug) ?? null;
}

export function getAllProjectSlugs() {
  return (data.projects ?? [])
    .map((project) => project.slug)
    .filter(Boolean);
}
