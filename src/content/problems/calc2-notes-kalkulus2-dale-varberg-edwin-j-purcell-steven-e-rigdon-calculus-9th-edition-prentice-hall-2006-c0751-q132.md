---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q132"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 15
question_label: "14.7 Exercise 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q132.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{F} = 2\mathbf{i} + xz\mathbf{j} + z^3\mathbf{k}$ and $\partial S$ be the boundary of the surface $z = xy^2$, $0 \le x \le 1$, $0 \le y \le 1$, oriented counterclockwise as viewed from above. Evaluate $\oint_{\partial S}\mathbf{F}\cdot\mathbf{T}\,ds$.

## Hint

$\operatorname{curl}\mathbf{F} = (-x, 0, z)$ and $\mathbf{n}\,dS = (-y^2, -2xy, 1)\,dx\,dy$.

## Solution

$\operatorname{curl}\mathbf{F} = (-x, 0, z)$. For $z = xy^2$, $\mathbf{n}\,dS = (-y^2, -2xy, 1)\,dx\,dy$, so
$$(\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS = \left(xy^2 + xy^2\right)dx\,dy = 2xy^2\,dx\,dy.$$
Hence
$$\oint_{\partial S} = \int_0^1\int_0^1 2xy^2\,dy\,dx = 2\cdot\frac{1}{2}\cdot\frac{1}{3} = \boxed{\frac{1}{3}}.
