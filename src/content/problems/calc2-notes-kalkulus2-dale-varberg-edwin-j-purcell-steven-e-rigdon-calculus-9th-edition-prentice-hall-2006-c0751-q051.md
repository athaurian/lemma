---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q051"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 20
question_label: "14.4 Exercise 20"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q051.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{F}$ be as in Problem 19. Calculate $\oint_C M\,dx + N\,dy$, where
(a) $C$ is the ellipse $x^2/9 + y^2/4 = 1$
(b) $C$ is the square with vertices $(1, -1)$, $(1, 1)$, $(-1, 1)$, and $(-1, -1)$
(c) $C$ is the triangle with vertices $(1, 0)$, $(2, 0)$, and $(1, 1)$.

## Hint

The integral equals $-2\pi$ times the winding number of $C$ about the origin, provided $C$ avoids the origin.

## Solution

The field of Problem 19 has the special property that its integral around any closed curve avoiding the origin is $-2\pi$ times the number of times the curve winds around the origin.

(a) The ellipse encloses the origin once, so the integral is $\boxed{-2\pi}$.

(b) The square also encloses the origin once, so the integral is $\boxed{-2\pi}$.

(c) The triangle with vertices $(1, 0)$, $(2, 0)$, $(1, 1)$ lies entirely in the half-plane $x \ge 1$ and does not enclose the origin. On its interior the field is smooth and $\partial N/\partial x = \partial M/\partial y$, so by Green's Theorem the integral is $\boxed{0}$.
