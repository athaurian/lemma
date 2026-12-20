---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q043"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 12
question_label: "14.4 Exercise 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q043.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, use the vector forms of Green's Theorem to calculate (a) $\oint_C \mathbf{F}\cdot\mathbf{n}\,ds$ and (b) $\oint_C \mathbf{F}\cdot\mathbf{T}\,ds$.

$\mathbf{F} = x\mathbf{i} + y\mathbf{j}$; $C$ is the unit circle.

## Hint

This is the radial field. Its divergence is constant and its curl is zero.

## Solution

Here $\operatorname{div}\mathbf{F} = 1 + 1 = 2$ and $\operatorname{curl}\mathbf{F}\cdot\mathbf{k} = 0$.
(a) $\oint_C \mathbf{F}\cdot\mathbf{n}\,ds = \iint_S 2\,dA = 2\pi$, the area of the unit disk being $\pi$.

(b) $\oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \iint_S 0\,dA = \boxed{0}$.
