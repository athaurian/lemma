---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q237"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q237.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

Solve for $x$.

$$\begin{vmatrix} x & -1 \\ 3 & 1-x \end{vmatrix} = \begin{vmatrix} 1 & 0 & -3 \\ 2 & x & -6 \\ 1 & 3 & x-5 \end{vmatrix}$$

## Hint

Evaluate both sides as polynomials in $x$, then solve the resulting quadratic equation.

## Solution

The left side is

$$\begin{vmatrix} x & -1 \\ 3 & 1-x \end{vmatrix} = x(1-x) - (-1)(3) = -x^2 + x + 3.$$

The right side is

$$\begin{vmatrix} 1 & 0 & -3 \\ 2 & x & -6 \\ 1 & 3 & x-5 \end{vmatrix} = 1\begin{vmatrix} x & -6 \\ 3 & x-5 \end{vmatrix} - 0 + (-3)\begin{vmatrix} 2 & x \\ 1 & 3 \end{vmatrix}$$

$$= \left(x(x-5) - (-6)(3)\right) - 3(6 - x) = (x^2 - 5x + 18) - 18 + 3x = x^2 - 2x.$$

Equating the two sides gives

$$-x^2 + x + 3 = x^2 - 2x \quad\Longrightarrow\quad 2x^2 - 3x - 3 = 0.$$

By the quadratic formula,

$$x = \frac{3 \pm \sqrt{9 + 24}}{4} = \frac{3 \pm \sqrt{33}}{4}.$$
