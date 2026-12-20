---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q034"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 3
question_label: "14.4 Exercise 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q034.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, use Green's Theorem to evaluate the given line integral. Begin by sketching the region $S$.

$\oint_C (2x + y^2)\,dx + (x^2 + 2y)\,dy$, where $C$ is the closed curve formed by $y = 0$, $x = 2$, and $y = x^3/4$

## Hint

Compute $N_x - M_y$ first. The region is $0 \le x \le 2$, $0 \le y \le x^3/4$.

## Solution

Here $M = 2x + y^2$ and $N = x^2 + 2y$, so
$$\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y} = 2x - 2y.$$
By Green's Theorem, with $S:\ 0 \le x \le 2$, $0 \le y \le x^3/4$,
$$\oint_C = \int_0^2\int_0^{x^3/4}(2x - 2y)\,dy\,dx = \int_0^2\left(2x\cdot\frac{x^3}{4} - \left(\frac{x^3}{4}\right)^2\right)dx = \int_0^2\left(\frac{x^4}{2} - \frac{x^6}{16}\right)dx.$$
Thus
$$\oint_C = \frac{32}{10} - \frac{128}{112} = \frac{16}{5} - \frac{8}{7} = \boxed{\frac{72}{35}}.$$

The region $S$ lies under $y = x^3/4$, above the $x$-axis, from $x = 0$ to $x = 2$.
