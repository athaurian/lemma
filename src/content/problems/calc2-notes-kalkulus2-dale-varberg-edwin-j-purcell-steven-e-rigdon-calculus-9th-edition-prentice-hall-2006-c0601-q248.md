---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q248"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Chapter 11 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review"
question_number: 12
question_label: "11.10 Sample Test 12"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q248.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 623 / book p. 614)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A plane through the point $(2,-4,-5)$ is perpendicular to the line joining the points $(-1,5,-7)$ and $(4,1,1)$.

(a) Write a vector equation of the plane.

(b) Find a Cartesian equation of the plane.

(c) Sketch the plane by drawing its traces.

## Hint

The direction of the line is a normal vector of the plane.

## Solution

The direction of the line is

$$\mathbf{n} = (4,1,1)-(-1,5,-7) = (5,-4,8).$$

(a) With $\mathbf{r}_0 = (2,-4,-5)$: $\mathbf{n}\cdot(\mathbf{r}-\mathbf{r}_0) = 0$, that is

$$(5,-4,8)\cdot(x-2,\, y+4,\, z+5) = 0.$$

(b) Expanding: $5x-4y+8z = 10+16-40 = -14$, so

$$5x-4y+8z = -14.$$

(c) The traces are the lines obtained by setting one variable to zero:

- $z=0$: $5x-4y = -14$
- $y=0$: $5x+8z = -14$
- $x=0$: $-4y+8z = -14$
