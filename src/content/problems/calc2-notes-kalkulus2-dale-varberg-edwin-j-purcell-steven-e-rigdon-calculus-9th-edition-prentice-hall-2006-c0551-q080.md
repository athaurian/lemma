---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q080"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps106"
question_number: 43
question_label: "10.6 Exercise 43"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q080.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 554)"
rubric_files: []
has_diagram: false
---

## Problem

43. Find the polar equation for the curve described by the following Cartesian equations.

(a) $y = 45$ (b) $x^2 + y^2 = 36$ (c) $x^2 - y^2 = 1$ (d) $4xy = 1$

(e) $y = 3x + 2$ (f) $3x^2 + 4y = 2$ (g) $x^2 + 2x + y^2 - 4y - 25 = 0$

## Hint

Substitute $x = r\cos\theta$ and $y = r\sin\theta$ in each equation and solve for $r$ when convenient.

## Solution

(a) $r\sin\theta = 45$, so $r = 45\csc\theta$.

(b) $r^2 = 36$, so $r = 6$.

(c) $r^2(\cos^2\theta - \sin^2\theta) = 1$, that is, $r^2\cos 2\theta = 1$.

(d) $4r^2\cos\theta\sin\theta = 1$, that is, $2r^2\sin 2\theta = 1$, so $r^2 = \dfrac{1}{2\sin 2\theta}$.

(e) $r\sin\theta = 3r\cos\theta + 2$, so $r(\sin\theta - 3\cos\theta) = 2$ and $r = \dfrac{2}{\sin\theta - 3\cos\theta}$.

(f) $3r^2\cos^2\theta + 4r\sin\theta = 2$.

(g) Completing the squares gives $(x + 1)^2 + (y - 2)^2 = 30$, so $r^2 + 2r\cos\theta - 4r\sin\theta + 5 = 30$, that is, $r^2 + 2r\cos\theta - 4r\sin\theta - 25 = 0$.