---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q229"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q229.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

$$A = \begin{bmatrix} -1 & -2 & -3 & -4 \\ 4 & 3 & 2 & 1 \\ 1 & 2 & 3 & 4 \\ -4 & -3 & -2 & -1 \end{bmatrix}$$

## Hint

Look for a row relation before expanding, then check it with both methods.

## Solution

(a) Expand along the first row. Each of the four $3 \times 3$ minors vanishes:

$$\begin{vmatrix} 3 & 2 & 1 \\ 2 & 3 & 4 \\ -3 & -2 & -1 \end{vmatrix} = 0, \quad \begin{vmatrix} 4 & 2 & 1 \\ 1 & 3 & 4 \\ -4 & -2 & -1 \end{vmatrix} = 0, \quad \begin{vmatrix} 4 & 3 & 1 \\ 1 & 2 & 4 \\ -4 & -3 & -1 \end{vmatrix} = 0, \quad \begin{vmatrix} 4 & 3 & 2 \\ 1 & 2 & 3 \\ -4 & -3 & -2 \end{vmatrix} = 0.$$

In each minor the first and third rows are opposite. For the first minor, $(-3, -2, -1) = -(3, 2, 1)$, and the same relation holds in the other three. Hence every minor is zero and

$$\det(A) = (-1)(0) - (-2)(0) + (-3)(0) - (-4)(0) = 0.$$

(b) $R_4 \to R_4 + R_2$ gives a zero row, hence $\det(A) = 0$. Indeed row 4 is the negative of row 2.
