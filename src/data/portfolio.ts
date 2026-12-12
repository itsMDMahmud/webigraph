import items from "./portfolio.json";

export type Project = {
  id: number;
  title: string;
  tag: string;
  cat: string;
  year: string;
  desc: string;
  img: string;
  metrics: string[];
};

/** Portfolio projects. Content lives in `portfolio.json`. */
export const projects: Project[] = items as Project[];

export const PORTFOLIO_FILTERS = ["All", "Web", "SaaS", "Design"];
