---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q126"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 9
question_label: "14.7 Exercise 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q126.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-12, use Stokes's Theorem to calculate $\displaystyle\oint_C \mathbf{F}\cdot\mathbf{T}\,ds$.

$\mathbf{F} = (y - x)\mathbf{i} + (x - z)\mathbf{j} + (x - y)\mathbf{k}$; $C$ is the boundary of the plane $x + 2y + z = 2$ in the first octant, oriented clockwise as viewed from above.

## Hint

$\operatorname{curl}\mathbf{F} = (0, 1, 2)$. Clockwise from above selects the downward normal.

## Solution

$\operatorname{curl}\mathbf{F} = (0, 1, 2)$. For $z = 2 - x - 2y$ the upward normal is $(1, 2, 1)\,dx\,dy$, so the downward one is $(-1, -2, -1)\,dx\,dy$. Then
$$\operatorname{curl}\mathbf{F}\cdot\mathbf{n}\,dS = (-2 - 2)\,dx\,dy = -4\,dx\,dy.$$
The projection is the triangle $x \ge 0$, $y \ge 0$, $x + 2y \le 2$, of area $1$. Hence
$$\oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \boxed{-4}.
