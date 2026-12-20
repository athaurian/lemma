---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 27
question_label: "27"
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
$$x_1 - 3x_2 + x_3 = 4$$
$$2x_1 - x_2 = -2$$
$$4x_1 - 3x_3 = 0$$

## Hint

One of the equations omits unknowns, so enter a zero in the corresponding column of the coefficient matrix. Check the determinant before forming the replaced determinants.

## Solution

The coefficient matrix is
$$A = \begin{bmatrix} 1 & -3 & 1 \\ 2 & -1 & 0 \\ 4 & 0 & -3 \end{bmatrix}, \qquad \det(A) = 1(3 - 0) + 3(-6 - 0) + 1(0 + 4) = -11 \neq 0.$$
With $b = [4, -2, 0]^{T}$,
$$\det(A_{x_1}) = \begin{vmatrix} 4 & -3 & 1 \\ -2 & -1 & 0 \\ 0 & 0 & -3 \end{vmatrix} = -3 \begin{vmatrix} 4 & -3 \\ -2 & -1 \end{vmatrix} = -3(-4 - 6) = 30,$$
$$\det(A_{x_2}) = \begin{vmatrix} 1 & 4 & 1 \\ 2 & -2 & 0 \\ 4 & 0 & -3 \end{vmatrix} = 1(6 - 0) - 4(-6 - 0) + 1(0 + 8) = 38,$$
$$\det(A_{x_3}) = \begin{vmatrix} 1 & -3 & 4 \\ 2 & -1 & -2 \\ 4 & 0 & 0 \end{vmatrix} = 4 \begin{vmatrix} -3 & 4 \\ -1 & -2 \end{vmatrix} = 4(6 + 4) = 40.$$
Hence
$$x_1 = \frac{30}{-11} = -\frac{30}{11}, \qquad x_2 = \frac{38}{-11} = -\frac{38}{11}, \qquad x_3 = \frac{40}{-11} = -\frac{40}{11}.$$

## Rubric Notes

Official answer key (p. 748): $x_1 = -30/11$, $x_2 = -38/11$, $x_3 = -40/11$.
