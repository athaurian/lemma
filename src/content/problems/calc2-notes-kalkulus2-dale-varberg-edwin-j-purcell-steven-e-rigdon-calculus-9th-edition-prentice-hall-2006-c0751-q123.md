---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q123"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 6
question_label: "14.7 Exercise 6"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q123.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, use Stokes's Theorem to calculate $\displaystyle\iint_S (\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS$.

$\mathbf{F} = (z - y)\mathbf{i} + (z + x)\mathbf{j} - (x + y)\mathbf{k}$; $S$ is the part of the paraboloid $z = 1 - x^2 - y^2$ above the $xy$-plane and $\mathbf{n}$ is the upward normal.

## Hint

$\operatorname{curl}\mathbf{F} = (-2, 2, 2)$ and $\mathbf{n}\,dS = (2x, 2y, 1)\,dx\,dy$.

## Solution

$\operatorname{curl}\mathbf{F} = (-2, 2, 2)$, and for $z = 1 - x^2 - y^2$ the upward normal gives $\mathbf{n}\,dS = (2x, 2y, 1)\,dx\,dy$. Hence
$$\operatorname{curl}\mathbf{F}\cdot\mathbf{n}\,dS = (-4x + 4y + 2)\,dx\,dy.$$
Over the unit disk the $x$ and $y$ terms integrate to zero, so
$$\iint_S = 2\cdot\pi = \boxed{2\pi}.
