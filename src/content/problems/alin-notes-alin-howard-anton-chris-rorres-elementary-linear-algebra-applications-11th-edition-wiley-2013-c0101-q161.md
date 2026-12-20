---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q161"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 0
question_label: "T1"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q161.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 132)"
rubric_files: []
has_diagram: false
---

## Problem

Find the determinant of
$$A = \begin{bmatrix} 4.2 & -1.3 & 1.1 & 6.0 \\ 0.0 & 0.0 & -3.2 & 3.4 \\ 4.5 & 1.3 & 0.0 & 14.8 \\ 4.7 & 1.0 & 3.4 & 2.3 \end{bmatrix}$$
by reducing the matrix to reduced row echelon form, and compare the result obtained in this way to that obtained in Exercise T1 of Section 2.1.

## Hint

Track the determinant as you do the elimination: a row interchange changes its sign, and the determinant of the final upper triangular matrix is the product of the pivots.

## Solution

Write the entries as exact fractions and apply Gaussian elimination, tracking the determinant:
- $R_3 \leftarrow R_3 - \frac{15}{14}R_1$ and $R_4 \leftarrow R_4 - \frac{47}{42}R_1$ (no change).
- $R_2 \leftrightarrow R_3$ (the determinant changes sign).
- $R_4 \leftarrow R_4 - \frac{1031}{1131}R_2$ (no change).
- $R_4 \leftarrow R_4 + \frac{36683}{36192}R_3$ (no change).

The resulting upper triangular matrix has diagonal entries
$$\frac{21}{5}, \quad \frac{377}{140}, \quad -\frac{16}{5}, \quad -\frac{1556149}{180960}.$$
Continuing to reduced row echelon form only divides each row by its pivot, and the reduced row echelon form is $I_4$. Since exactly one interchange was used,
$$\det(A) = (-1)\left(\frac{21}{5}\right)\left(\frac{377}{140}\right)\left(-\frac{16}{5}\right)\left(-\frac{1556149}{180960}\right) = -\frac{1556149}{5000} = -311.2298.$$
This is the value to compare with the one obtained in Exercise T1 of Section 2.1.
