---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q184"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 3
question_label: "13.9 Exercise 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the transformation $x = u\sin v$, $y = u\cos v$, sketch the $u$-curves and $v$-curves for the grid $\{(u,v): (u = 0,1,2,3 \text{ and } 0 \le v \le \pi) \text{ or } (v = 0, \pi/2, \pi \text{ and } 0 \le u \le 3)\}$.

## Hint

Compute $x^2 + y^2$, and also $x/y$.

## Solution

Since $x^2 + y^2 = u^2(\sin^2 v + \cos^2 v) = u^2$ and $x/y = \tan v$:

**$u$-curves** ($u$ fixed): $x^2 + y^2 = u^2$, circles of radius $u$ centered at the origin. Because $0 \le v \le \pi$ and $x = u\sin v \ge 0$ for $u \ge 0$, only the right semicircle ($x \ge 0$) is traced. For $u = 0$ the "circle" is just the origin, for $u = 1,2,3$ the radii are $1,2,3$.

**$v$-curves** ($v$ fixed): rays from the origin. For $v = 0$ the ray is the positive $y$-axis ($x = 0$, $y = u \ge 0$), for $v = \pi/2$ it is the positive $x$-axis, and for $v = \pi$ it is the negative $y$-axis. In general the ray has slope $y/x = \cot v$.

So the grid covers the right half-disk of radius 3 with concentric semicircles and radial rays.
