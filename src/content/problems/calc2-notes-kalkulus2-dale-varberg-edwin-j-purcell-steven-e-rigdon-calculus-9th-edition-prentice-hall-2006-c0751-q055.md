---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q055"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 24
question_label: "14.4 Exercise 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q055.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

Calculate the work done by $\mathbf{F} = 2y\mathbf{i} - 3x\mathbf{j}$ in moving an object around the astroid of Problem 23.

## Hint

Work equals $\iint_S \operatorname{curl}\mathbf{F}\cdot\mathbf{k}\,dA$, and the area of the astroid is known from Problem 23.

## Solution

Here $\operatorname{curl}\mathbf{F}\cdot\mathbf{k} = \dfrac{\partial}{\partial x}(-3x) - \dfrac{\partial}{\partial y}(2y) = -3 - 2 = -5$. The astroid is traversed counterclockwise with the parametrization of Problem 23, so by Green's Theorem
$$W = \oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \iint_S (-5)\,dA = -5\cdot\frac{3\pi a^2}{8} = \boxed{-\frac{15\pi a^2}{8}}.$$
