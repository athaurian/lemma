---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q239"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q239.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-24, use the adjoint method (Theorem 2.3.6) to find the inverse of the given matrix, if it exists.

**18.** The matrix in Exercise 2.

## Hint

Compute the determinant first, then transpose the cofactor matrix.

## Solution

The matrix is $A = \begin{bmatrix} 7 & -1 \\ -2 & -6 \end{bmatrix}$, with

$$\det(A) = (7)(-6) - (-1)(-2) = -44.$$

The cofactor matrix is

$$C = \begin{bmatrix} -6 & 2 \\ 1 & 7 \end{bmatrix},$$

so

$$\text{adj}(A) = C^T = \begin{bmatrix} -6 & 1 \\ 2 & 7 \end{bmatrix}.$$

Since $\det(A) \neq 0$,

$$A^{-1} = \frac{1}{\det(A)}\text{adj}(A) = -\frac{1}{44}\begin{bmatrix} -6 & 1 \\ 2 & 7 \end{bmatrix} = \begin{bmatrix} \tfrac{3}{22} & -\tfrac{1}{44} \\ -\tfrac{1}{22} & -\tfrac{7}{44} \end{bmatrix}.$$
