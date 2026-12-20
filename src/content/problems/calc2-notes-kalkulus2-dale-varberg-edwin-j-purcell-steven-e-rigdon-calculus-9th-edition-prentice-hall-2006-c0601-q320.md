---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q320"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps121"
question_number: 23
question_label: "12.1 Exercise 23"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q320.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 632 / book p. 623)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T(x,y)$ be the temperature at a point $(x,y)$ in the plane. Draw the isothermal curves corresponding to $T = \frac{1}{10},\frac{1}{5},\frac{1}{2},0$ if

$$T(x,y) = \frac{x^2}{x^2+y^2}.$$

## Hint

Solve $x^2 = k(x^2+y^2)$ for each $k$.

## Solution

For $0 < k < 1$,

$$\frac{x^2}{x^2+y^2} = k \implies (1-k)x^2 = ky^2 \implies y = \pm x\sqrt{\frac{1-k}{k}},$$

so the isotherms are pairs of rays from the origin. For $k = 0$: $x = 0$ with $y \ne 0$, the $y$-axis (minus the origin).

- $k = \frac{1}{10}$: $y = \pm 3x$
- $k = \frac{1}{5}$: $y = \pm 2x$
- $k = \frac{1}{2}$: $y = \pm x$
- $k = 0$: the $y$-axis

The temperature is undefined at the origin, where all rays meet.
