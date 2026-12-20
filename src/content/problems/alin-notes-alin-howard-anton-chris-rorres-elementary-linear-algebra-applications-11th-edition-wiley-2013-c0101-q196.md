---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q196"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---
## Problem

In Exercises 24–29, solve by Cramer’s rule, where it applies.
$$3x_1 - x_2 + x_3 = 4$$
$$-x_1 + 7x_2 - 2x_3 = 1$$
$$2x_1 + 6x_2 - x_3 = 5$$

## Hint

Compute the determinant of the coefficient matrix before doing anything else. Cramer’s rule needs it to be nonzero.

## Solution

The coefficient matrix is
$$A = \begin{bmatrix} 3 & -1 & 1 \\ -1 & 7 & -2 \\ 2 & 6 & -1 \end{bmatrix}.$$
Expanding along the first row,
$$\det(A) = 3(-7 + 12) + 1(1 + 4) + 1(-6 - 14) = 15 + 5 - 20 = 0.$$
Since the determinant is zero, $A$ is not invertible and Cramer’s rule does not apply.

The system is in fact dependent rather than inconsistent: the third row of the augmented matrix is the sum of the first two, since $(3, -1, 1, 4) + (-1, 7, -2, 1) = (2, 6, -1, 5)$. So the system has infinitely many solutions, but they cannot be found by Cramer’s rule.

## Rubric Notes

Official answer key (p. 748): Cramer’s rule does not apply.
