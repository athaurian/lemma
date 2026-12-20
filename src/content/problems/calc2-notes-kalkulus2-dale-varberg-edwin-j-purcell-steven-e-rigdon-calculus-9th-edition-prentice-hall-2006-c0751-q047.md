---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q047"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 16
question_label: "14.4 Exercise 16"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q047.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

If $\mathbf{F} = (x^2 + y^2)\mathbf{i} + 2xy\mathbf{j}$, calculate the circulation of $\mathbf{F}$ around $C$ of Problem 14; that is, calculate $\oint_C \mathbf{F}\cdot\mathbf{T}\,ds$.

## Hint

Compute the scalar curl $N_x - M_y$.

## Solution

Here $\operatorname{curl}\mathbf{F}\cdot\mathbf{k} = \dfrac{\partial}{\partial x}(2xy) - \dfrac{\partial}{\partial y}(x^2 + y^2) = 2y - 2y = 0$. Therefore
$$\oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \iint_S 0\,dA = \boxed{0}.$$
