---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q035"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 4
question_label: "14.4 Exercise 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q035.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, use Green's Theorem to evaluate the given line integral. Begin by sketching the region $S$.

$\oint_C xy\,dx + (x + y)\,dy$, where $C$ is the triangle with vertices $(0, 0)$, $(2, 0)$, and $(0, 1)$

## Hint

Here $N_x - M_y = 1 - x$. The centroid of the triangle makes $\iint_S x\,dA$ easy.

## Solution

Here $M = xy$ and $N = x + y$, so
$$\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y} = 1 - x.$$
The triangle has area $1$ and centroid $x$-coordinate $2/3$, so $\iint_S x\,dA = 2/3$. By Green's Theorem,
$$\oint_C = \iint_S (1 - x)\,dA = 1 - \frac{2}{3} = \boxed{\frac{1}{3}}.$$

Equivalently, with $S:\ 0 \le x \le 2$, $0 \le y \le 1 - x/2$,
$$\iint_S (1 - x)\,dA = \int_0^2 (1 - x)\left(1 - \frac{x}{2}\right)dx = \frac{1}{3}.$$

The region is the right triangle with legs $2$ and $1$ along the axes.
