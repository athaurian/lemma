---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q230"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 749, Answers to Exercises)"
has_diagram: false
---

## Problem

Evaluate the determinants in Exercises 3-6 by using the arrow technique (see Example 7 in Section 2.1).

## Hint

Repeat the first two columns to the right of the matrix, add the three products along the downward diagonals, and subtract the three products along the upward diagonals.

## Solution

The arrow technique for a $3 \times 3$ matrix $A$ is

$$\det(A) = (a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}) - (a_{13}a_{22}a_{31} + a_{11}a_{23}a_{32} + a_{12}a_{21}a_{33}).$$

Exercise 3: $A = \begin{bmatrix} -1 & 5 & 2 \\ 0 & 2 & -1 \\ -3 & 1 & 1 \end{bmatrix}$.

Downward products: $(-1)(2)(1) + (5)(-1)(-3) + (2)(0)(1) = -2 + 15 + 0 = 13$.

Upward products: $(2)(2)(-3) + (-1)(-1)(1) + (5)(0)(1) = -12 + 1 + 0 = -11$.

$$\det(A) = 13 - (-11) = 24.$$

Exercise 4: $A = \begin{bmatrix} -1 & -2 & -3 \\ -4 & -5 & -6 \\ -7 & -8 & -9 \end{bmatrix}$.

Downward products: $(-1)(-5)(-9) + (-2)(-6)(-7) + (-3)(-4)(-8) = -45 - 84 - 96 = -225$.

Upward products: $(-3)(-5)(-7) + (-1)(-6)(-8) + (-2)(-4)(-9) = -105 - 48 - 72 = -225$.

$$\det(A) = -225 - (-225) = 0.$$

Exercise 5: $A = \begin{bmatrix} 3 & 0 & -1 \\ 1 & 1 & 1 \\ 0 & 4 & 2 \end{bmatrix}$.

Downward products: $(3)(1)(2) + (0)(1)(0) + (-1)(1)(4) = 6 + 0 - 4 = 2$.

Upward products: $(-1)(1)(0) + (3)(1)(4) + (0)(1)(2) = 0 + 12 + 0 = 12$.

$$\det(A) = 2 - 12 = -10.$$

Exercise 6: $A = \begin{bmatrix} -5 & 1 & 4 \\ 3 & 0 & 2 \\ 1 & -2 & 2 \end{bmatrix}$.

Downward products: $(-5)(0)(2) + (1)(2)(1) + (4)(3)(-2) = 0 + 2 - 24 = -22$.

Upward products: $(4)(0)(1) + (-5)(2)(-2) + (1)(3)(2) = 0 + 20 + 6 = 26$.

$$\det(A) = -22 - 26 = -48.$$

## Rubric Notes

Official answer key:
- Exercise 3: $24$
- Exercise 4: $0$
- Exercise 5: $-10$
- Exercise 6: $-48$
