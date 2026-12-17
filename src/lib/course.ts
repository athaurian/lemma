import type { Course } from "./problems";

const COURSE_IDS: Course[] = ["calc1", "dm1"];

// Problem ids start with their course name ("calc1-...", "dm1-...").
// This module stays free of astro:content so client scripts can import it.
export function courseOfId(id: string): Course {
  const course = COURSE_IDS.find((item) => id.startsWith(`${item}-`));
  if (!course) throw new Error(`Cannot derive a course from problem id ${id}`);
  return course;
}
