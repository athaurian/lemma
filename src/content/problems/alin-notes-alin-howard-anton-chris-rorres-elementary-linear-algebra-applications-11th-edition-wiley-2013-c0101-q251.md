---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q251"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q251.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

Use determinants to show that for all real values of $\lambda$, the only solution of

$$x - 2y = \lambda x$$
$$x - y = \lambda y$$

is $x = 0$, $y = 0$.

## Hint

Move the $\lambda$ terms to the left and examine the determinant of the resulting coefficient matrix.

## Solution

Rewrite the system as

$$(1 - \lambda)x - 2y = 0$$
$$x + (-1 - \lambda)y = 0.$$

The determinant of the coefficient matrix is

$$D = \begin{vmatrix} 1 - \lambda & -2 \\ 1 & -1 - \lambda \end{vmatrix} = (1 - \lambda)(-1 - \lambda) - (-2)(1) = \lambda^2 - 1 + 2 = \lambda^2 + 1.$$

For every real $\lambda$, $\lambda^2 + 1 \ge 1 > 0$, so $D \neq 0$. By Cramer's rule,

$$x = \frac{\begin{vmatrix} 0 & -2 \\ 0 & -1 - \lambda \end{vmatrix}}{D} = 0, \qquad y = \frac{\begin{vmatrix} 1 - \lambda & 0 \\ 1 & 0 \end{vmatrix}}{D} = 0.$$

So the trivial solution is the only solution.
