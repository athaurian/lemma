---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q330"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 29
question_label: "14.2 Exercise 29"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q330.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a line integral to find the area of the part cut out of the vertical square cylinder $|x| + |y| = a$ by the sphere $x^2 + y^2 + z^2 = a^2$. Check your answer by finding a trivial way to do this problem.

## Hint

On the cylinder $|x|+|y| = a$, the height of the sphere above a point is $2\sqrt{a^2-x^2-y^2}$, so the area is $\int_C 2\sqrt{a^2-x^2-y^2}\,ds$ over the square. Each side is a plane $x+y = a$ with $ds = \sqrt{2}\,dx$.

## Solution

By symmetry, compute one side of the square and multiply by $4$. On the side $x+y = a$, $0 \le x \le a$, the sphere gives $|z| \le \sqrt{a^2-x^2-y^2} = \sqrt{2x(a-x)}$, and $ds = \sqrt{2}\,dx$. So one side has area
$$\int_0^a 2\sqrt{2x(a-x)}\cdot\sqrt{2}\,dx = 4\int_0^a\sqrt{x(a-x)}\,dx = 4\cdot\frac{\pi a^2}{8} = \frac{\pi a^2}{2},$$
using that $\int_0^a\sqrt{x(a-x)}\,dx$ is the area of a semicircle of radius $a/2$. The total is
$$4\cdot\frac{\pi a^2}{2} = 2\pi a^2.$$
Trivial way: on each side, the plane $x+y = a$ cuts the sphere in a circle of radius $\sqrt{a^2-(a/\sqrt{2})^2} = a/\sqrt{2}$ centered at $(a/2,a/2,0)$. That circle lies entirely on the side, so each side contributes the area of a disk $\pi(a/\sqrt{2})^2 = \pi a^2/2$, and the total is $2\pi a^2$.
