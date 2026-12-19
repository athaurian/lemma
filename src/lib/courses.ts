// Course registry shared by the server build and the client browser.
// Keep this module free of astro:content imports so client scripts can use it.

// Listing order. A later semester appends at the end, and every consumer reads
// this order instead of repeating a course list.
export const COURSES = [
  { id: "calc1", name: "Calculus 1", semester: 1 },
  { id: "dm1", name: "Discrete Mathematics 1", semester: 1 },
  { id: "alin", name: "Linear Algebra", semester: 2 },
  { id: "calc2", name: "Calculus 2", semester: 2 },
  { id: "dm2", name: "Discrete Mathematics 2", semester: 2 },
] as const;

export type Course = (typeof COURSES)[number]["id"];

export const COURSE_IDS: readonly Course[] = COURSES.map((course) => course.id);

export const COURSE_NAMES: Record<Course, string> = Object.fromEntries(
  COURSES.map((course) => [course.id, course.name]),
) as Record<Course, string>;

// Lookup for strings that arrive from a JSON payload or a URL, where the
// caller cannot narrow the type first.
export function courseName(course: string): string {
  return COURSE_NAMES[course as Course] ?? course;
}

export interface SemesterGroup {
  semester: number;
  courses: Course[];
}

// Registry order groups courses by semester, so a later semester adds one group
// without a change in the home page or the course switcher.
export function coursesBySemester(): SemesterGroup[] {
  const groups: SemesterGroup[] = [];
  for (const course of COURSES) {
    const last = groups[groups.length - 1];
    if (last && last.semester === course.semester) last.courses.push(course.id);
    else groups.push({ semester: course.semester, courses: [course.id] });
  }
  return groups;
}
