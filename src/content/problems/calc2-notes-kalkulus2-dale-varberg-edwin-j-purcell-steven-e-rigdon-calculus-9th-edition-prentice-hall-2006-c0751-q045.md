---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q045"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 14
question_label: "14.4 Exercise 14"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q045.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

If $\mathbf{F} = (x^2 + y^2)\mathbf{i} + 2xy\mathbf{j}$, find the flux of $\mathbf{F}$ across the boundary $C$ of the unit square with vertices $(0, 0)$, $(1, 0)$, $(1, 1)$, and $(0, 1)$; that is, calculate $\oint_C \mathbf{F}\cdot\mathbf{n}\,ds$.

## Hint

Flux across a closed curve is the double integral of the divergence.

## Solution

Here $\operatorname{div}\mathbf{F} = 2x + 2x = 4x$. By the vector form of Green's Theorem over the unit square $S$,
$$\oint_C \mathbf{F}\cdot\mathbf{n}\,ds = \iint_S 4x\,dA = 4\int_0^1 x\,dx = \boxed{2}.$$
