---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q036"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 5
question_label: "14.4 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q036.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, use Green's Theorem to evaluate the given line integral. Begin by sketching the region $S$.

$\oint_C (x^2 + 4xy)\,dx + (2x^2 + 3y)\,dy$, where $C$ is the ellipse $9x^2 + 16y^2 = 144$

## Hint

Compute $N_x - M_y$ before doing any integral.

## Solution

Here $M = x^2 + 4xy$ and $N = 2x^2 + 3y$, so
$$\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y} = 4x - 4x = 0.$$
Therefore, by Green's Theorem,
$$\oint_C = \iint_S 0\,dA = \boxed{0}.$$

The region $S$ is the interior of the ellipse $\dfrac{x^2}{16} + \dfrac{y^2}{9} = 1$.
