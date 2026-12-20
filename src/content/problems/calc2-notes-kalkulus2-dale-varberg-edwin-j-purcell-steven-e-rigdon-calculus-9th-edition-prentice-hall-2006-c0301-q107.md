---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q107"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q107.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.
$y = 2 - x$, $y = 0$, $x = 0$

## Hint

The region is a right triangle with vertices $(0,0)$, $(2,0)$ and $(0,2)$, so its centroid is the average of its vertices. Confirm it with the moment integrals.

## Solution

The region is the triangle under $y = 2 - x$ from $x = 0$ to $x = 2$. Its area is

$$A = \int_0^2 (2 - x)\,dx = \left[2x - \frac{x^2}{2}\right]_0^2 = 2.$$

The moments are

$$M_y = \int_0^2 x(2 - x)\,dx = \left[x^2 - \frac{x^3}{3}\right]_0^2 = 4 - \frac{8}{3} = \frac{4}{3},$$

$$M_x = \frac{1}{2}\int_0^2 (2 - x)^2\,dx = \frac{1}{2}\left[-\frac{(2-x)^3}{3}\right]_0^2 = \frac{1}{2}\cdot\frac{8}{3} = \frac{4}{3}.$$

Hence

$$\bar{x} = \frac{M_y}{A} = \frac{4/3}{2} = \frac{2}{3}, \qquad \bar{y} = \frac{M_x}{A} = \frac{2}{3}.$$

This agrees with the vertex average $\left(\frac{0+2+0}{3}, \frac{0+0+2}{3}\right)$ of the triangle.

$$\boxed{(\bar{x}, \bar{y}) = \left(\frac{2}{3}, \frac{2}{3}\right)}$$
