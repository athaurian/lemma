---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q133"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 16
question_label: "14.7 Exercise 16"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q133.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{F} = 2\mathbf{i} + xz\mathbf{j} + z^3\mathbf{k}$ and $\partial S$ be the boundary of the surface $z = x^2y^2$, $x^2 + y^2 \le a^2$, oriented counterclockwise as viewed from above. Evaluate $\oint_{\partial S}\mathbf{F}\cdot\mathbf{T}\,ds$.

## Hint

$\operatorname{curl}\mathbf{F} = (-x, 0, z)$ and $\mathbf{n}\,dS = (-2xy^2, -2x^2y, 1)\,dx\,dy$.

## Solution

$\operatorname{curl}\mathbf{F} = (-x, 0, z)$. For $z = x^2y^2$, $\mathbf{n}\,dS = (-2xy^2, -2x^2y, 1)\,dx\,dy$, so
$$(\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS = \left(2x^2y^2 + x^2y^2\right)dx\,dy = 3x^2y^2\,dx\,dy.$$
In polar coordinates over the disk,
$$\oint_{\partial S} = 3\int_0^{2\pi}\int_0^a r^4\cos^2\theta\sin^2\theta\,r\,dr\,d\theta = 3\cdot\frac{a^6}{6}\cdot\frac{\pi}{4} = \boxed{\frac{\pi a^6}{8}}.
