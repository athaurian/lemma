---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q463"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps105"
question_number: 2
question_label: "10.5 Exercise 2"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q463.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 550)"
rubric_files: []
has_diagram: false
---

## Problem

Plot the points whose polar coordinates are $(3, 2\pi)$, $(2, \frac{1}{2}\pi)$, $(4, -\frac{1}{3}\pi)$, $(0, 0)$, $(1, 54\pi)$, $(3, -\frac{1}{6}\pi)$, $(1, \frac{1}{2}\pi)$, and $(3, -\frac{3}{2}\pi)$.

## Hint

Use $x = r\cos\theta$, $y = r\sin\theta$, and reduce angles modulo $2\pi$ where convenient.

## Solution

Using $x = r\cos\theta$ and $y = r\sin\theta$:
- $(3, 2\pi) \mapsto (3, 0)$
- $(2, \frac{1}{2}\pi) \mapsto (0, 2)$
- $(4, -\frac{1}{3}\pi) \mapsto (2, -2\sqrt{3})$
- $(0, 0) \mapsto (0, 0)$
- $(1, 54\pi) \mapsto (1, 0)$ since $54\pi = 27(2\pi)$
- $(3, -\frac{1}{6}\pi) \mapsto (\frac{3\sqrt{3}}{2}, -\frac{3}{2})$
- $(1, \frac{1}{2}\pi) \mapsto (0, 1)$
- $(3, -\frac{3}{2}\pi) \mapsto (0, 3)$

Plot these Cartesian positions: all the points with even multiples of $\pi$ lie on the positive $x$-axis, $(0,1)$, $(0,2)$, $(0,3)$ on the positive $y$-axis, and the remaining two in the fourth quadrant.
