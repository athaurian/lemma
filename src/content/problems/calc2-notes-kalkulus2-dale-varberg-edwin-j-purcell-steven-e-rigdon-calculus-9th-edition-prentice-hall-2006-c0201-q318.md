---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q318"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 66
question_label: "4.1 Exercise 66"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 232)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Derive the formulas $A_n = \frac12nr^2\sin(2\pi/n)$ and $B_n = nr^2\tan(\pi/n)$ for the areas of the inscribed and circumscribed regular $n$-sided polygons for a circle of radius $r$. Then show that $\lim_{n\to\infty} A_n$ and $\lim_{n\to\infty} B_n$ are both $\pi r^2$.

## Hint

Split each polygon into $n$ triangles with a vertex at the center of the circle.

## Solution

**Inscribed polygon.** Join the center to the $n$ vertices; this gives $n$ congruent isosceles triangles with two sides $r$ and included angle $\frac{2\pi}{n}$. Hence
$$A_n = n\cdot\frac12r^2\sin\frac{2\pi}{n} = \frac12nr^2\sin\frac{2\pi}{n}.$$

**Circumscribed polygon.** Join the center to the $n$ vertices and to the $n$ points of tangency; this gives $2n$ right triangles with legs $r$ (apothem) and $r\tan\frac{\pi}{n}$, so each of the $n$ triangles has area $r\cdot r\tan\frac{\pi}{n}$. Hence
$$B_n = n r^2\tan\frac{\pi}{n}.$$

**Limits.** With $u = \frac{2\pi}{n} \to 0$,
$$A_n = \frac12 n r^2\sin\frac{2\pi}{n} = \pi r^2\cdot\frac{\sin(2\pi/n)}{2\pi/n} \to \pi r^2\cdot 1 = \pi r^2,$$
since $\lim_{u\to 0}\frac{\sin u}{u} = 1$. Similarly, with $u = \frac{\pi}{n}$,
$$B_n = n r^2\tan\frac{\pi}{n} = \pi r^2\cdot\frac{\tan(\pi/n)}{\pi/n} \to \pi r^2\cdot 1 = \pi r^2.$$
