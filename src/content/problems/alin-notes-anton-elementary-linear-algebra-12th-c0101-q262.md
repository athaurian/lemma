---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q262"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 0
question_label: "T1"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q262.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 146)"
rubric_files: []
has_diagram: false
---

## Problem

Find the determinant of

$$A = \begin{bmatrix} 4.2 & -1.3 & 1.1 & 6.0 \\ 0.0 & 0.0 & -3.2 & 3.4 \\ 4.5 & 1.3 & 0.0 & 14.8 \\ 4.7 & 1.0 & 3.4 & 2.3 \end{bmatrix}$$

by reducing the matrix to reduced row echelon form, and compare the result obtained in this way to that obtained in Exercise T1 of Section 2.1.

## Hint

Track the determinant during elimination: a row interchange changes its sign, and the determinant of an upper triangular matrix is the product of its pivots.

## Solution

Write the entries as exact fractions:

$$A = \begin{bmatrix} \frac{21}{5} & -\frac{13}{10} & \frac{11}{10} & 6 \\[2pt] 0 & 0 & -\frac{16}{5} & \frac{17}{5} \\[2pt] \frac{9}{2} & \frac{13}{10} & 0 & \frac{74}{5} \\[2pt] \frac{47}{10} & 1 & \frac{17}{5} & \frac{23}{10} \end{bmatrix}.$$

Apply Gaussian elimination, tracking the determinant:

- $R_{3} \leftarrow R_{3} - \frac{15}{14}R_{1}$ and $R_{4} \leftarrow R_{4} - \frac{47}{42}R_{1}$ (determinant unchanged).
- $R_{2} \leftrightarrow R_{3}$ (the determinant changes sign).
- $R_{4} \leftarrow R_{4} - \frac{1031}{1131}R_{2}$ (determinant unchanged).
- $R_{4} \leftarrow R_{4} + \frac{36683}{36192}R_{3}$ (determinant unchanged).

The resulting matrix is upper triangular with diagonal entries

$$\frac{21}{5}, \quad \frac{377}{140}, \quad -\frac{16}{5}, \quad -\frac{1556149}{180960}.$$

Exactly one interchange was used, so

$$\det(A) = (-1)\left(\frac{21}{5}\right)\left(\frac{377}{140}\right)\left(-\frac{16}{5}\right)\left(-\frac{1556149}{180960}\right) = -\frac{1556149}{5000} = -311.2298.$$

Continuing the reduction to reduced row echelon form only divides each row by its pivot, and the reduced row echelon form is $I_{4}$. The determinant read off from that reduction is the same product of pivots with the sign from the one interchange, so it equals $-311.2298$. This agrees with the value obtained in Exercise T1 of Section 2.1, which computes the determinant of the same matrix with a technology utility.
