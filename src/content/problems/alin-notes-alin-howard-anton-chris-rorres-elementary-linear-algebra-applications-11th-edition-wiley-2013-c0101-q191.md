---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q191"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q191.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---
## Problem

In Exercises 24–29, solve by Cramer’s rule, where it applies.
$$7x_1 - 2x_2 = 3$$
$$3x_1 + x_2 = 5$$

## Hint

Write the system as $Ax = b$ and compute the determinant of $A$ first. If it is nonzero, replace one column of $A$ by $b$ at a time and take the ratio of determinants.

## Solution

Here
$$A = \begin{bmatrix} 7 & -2 \\ 3 & 1 \end{bmatrix}, \qquad b = \begin{bmatrix} 3 \\ 5 \end{bmatrix}, \qquad \det(A) = 7 \cdot 1 - (-2) \cdot 3 = 13 \neq 0,$$
so Cramer’s rule applies. Replacing the first column by $b$,
$$x_1 = \frac{\begin{vmatrix} 3 & -2 \\ 5 & 1 \end{vmatrix}}{13} = \frac{3 + 10}{13} = \frac{13}{13} = 1,$$
and replacing the second column by $b$,
$$x_2 = \frac{\begin{vmatrix} 7 & 3 \\ 3 & 5 \end{vmatrix}}{13} = \frac{35 - 9}{13} = \frac{26}{13} = 2.$$
The solution is $x_1 = 1$, $x_2 = 2$, which checks in both equations.
