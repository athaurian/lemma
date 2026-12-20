---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q046"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 15
question_label: "14.4 Exercise 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q046.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

Find the work done by $\mathbf{F} = (x^2 + y^2)\mathbf{i} - 2xy\mathbf{j}$ in moving a body counterclockwise around the curve $C$ of Problem 14.

## Hint

Work is the tangential line integral, equal to $\iint_S \operatorname{curl}\mathbf{F}\cdot\mathbf{k}\,dA$.

## Solution

Here $\operatorname{curl}\mathbf{F}\cdot\mathbf{k} = \dfrac{\partial}{\partial x}(-2xy) - \dfrac{\partial}{\partial y}(x^2 + y^2) = -2y - 2y = -4y$. The curve $C$ bounds the unit square $S$, so
$$W = \oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \iint_S (-4y)\,dA = -4\int_0^1 y\,dy = \boxed{-2}.$$
