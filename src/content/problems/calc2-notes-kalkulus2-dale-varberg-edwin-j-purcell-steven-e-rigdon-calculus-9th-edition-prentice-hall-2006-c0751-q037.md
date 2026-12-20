---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q037"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 6
question_label: "14.4 Exercise 6"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q037.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, use Green's Theorem to evaluate the given line integral. Begin by sketching the region $S$.

$\oint_C (e^{3x} + 2y)\,dx + (x^2 + \sin y)\,dy$, where $C$ is the rectangle with vertices $(2, 1)$, $(6, 1)$, $(6, 4)$, and $(2, 4)$.

## Hint

$N_x - M_y = 2x - 2$. The rectangle has side lengths $4$ and $3$.

## Solution

Here $M = e^{3x} + 2y$ and $N = x^2 + \sin y$, so
$$\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y} = 2x - 2.$$
By Green's Theorem over the rectangle $2 \le x \le 6$, $1 \le y \le 4$,
$$\oint_C = \int_2^6\int_1^4 (2x - 2)\,dy\,dx = 3\int_2^6 (2x - 2)\,dx = 3\left[x^2 - 2x\right]_2^6 = 3(24) = \boxed{72}.$$
