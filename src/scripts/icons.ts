import {
  Bug,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Copy,
  FileText,
  Flag,
  Info,
  Lightbulb,
  Link2,
  ListChecks,
  LoaderCircle,
  Search,
  ShieldCheck,
  ShieldQuestion,
  TriangleAlert,
  X,
} from "lucide";

const ICONS = {
  bug: Bug,
  check: Check,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  "circle-alert": CircleAlert,
  "circle-check": CircleCheck,
  copy: Copy,
  "file-text": FileText,
  flag: Flag,
  info: Info,
  lightbulb: Lightbulb,
  "link-2": Link2,
  "list-checks": ListChecks,
  "loader-circle": LoaderCircle,
  search: Search,
  "shield-check": ShieldCheck,
  "shield-question": ShieldQuestion,
  "triangle-alert": TriangleAlert,
  x: X,
} as const;

export type IconName = keyof typeof ICONS;

function attributes(values: Record<string, string>): string {
  return Object.entries(values)
    .map(([key, value]) => `${key}="${value.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}"`)
    .join(" ");
}

export function icon(name: IconName, className = "icon"): string {
  const node = ICONS[name] as unknown as [string, Record<string, string>][];
  const children = node.map(([tag, attrs]) => `<${tag} ${attributes(attrs)}></${tag}>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="${className}" aria-hidden="true">${children}</svg>`;
}
