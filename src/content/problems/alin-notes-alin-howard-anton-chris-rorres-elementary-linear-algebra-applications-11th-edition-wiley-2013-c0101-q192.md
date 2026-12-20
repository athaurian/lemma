---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q192"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 25
question_label: "25"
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
$$4x + 5y = 2$$
$$11x + y + 2z = 3$$
$$x + 5y + 2z = 1$$

## Hint

Compute the determinant of the coefficient matrix first. When it is nonzero, each unknown is the ratio of two determinants obtained by replacing the matching column with the constants.

## Solution

The coefficient matrix is
$$A = \begin{bmatrix} 4 & 5 & 0 \\ 11 & 1 & 2 \\ 1 & 5 & 2 \end{bmatrix}, \qquad \det(A) = 4(2 - 10) - 5(22 - 2) + 0 = -32 - 100 = -132 \neq 0,$$
so Cramer’s rule applies. Replacing the columns of $A$ by $b = [2, 3, 1]^{T}$ one at a time,
$$\det(A_x) = \begin{vmatrix} 2 & 5 & 0 \\ 3 & 1 & 2 \\ 1 & 5 & 2 \end{vmatrix} = 2(2 - 10) - 5(6 - 2) = -16 - 20 = -36,$$
$$\det(A_y) = \begin{vmatrix} 4 & 2 & 0 \\ 11 & 3 & 2 \\ 1 & 1 & 2 \end{vmatrix} = 4(6 - 2) - 2(22 - 2) = 16 - 40 = -24,$$
$$\det(A_z) = \begin{vmatrix} 4 & 5 & 2 \\ 11 & 1 & 3 \\ 1 & 5 & 1 \end{vmatrix} = 4(1 - 15) - 5(11 - 3) + 2(55 - 1) = -56 - 40 + 108 = 12.$$
Hence
$$x = \frac{-36}{-132} = \frac{3}{11}, \qquad y = \frac{-24}{-132} = \frac{2}{11}, \qquad z = \frac{12}{-132} = -\frac{1}{11}.$$

## Rubric Notes

Official answer key (p. 748): $x = 3/11$, $y = 2/11$, $z = -1/11$.
