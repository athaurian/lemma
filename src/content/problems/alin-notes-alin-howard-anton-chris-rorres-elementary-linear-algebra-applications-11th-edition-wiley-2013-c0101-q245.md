---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q245"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q245.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-24, use the adjoint method (Theorem 2.3.6) to find the inverse of the given matrix, if it exists.

**24.** The matrix in Exercise 8.

## Hint

Look at rows 2 and 4 before doing any work.

## Solution

The matrix is

$$A = \begin{bmatrix} -1 & -2 & -3 & -4 \\ 4 & 3 & 2 & 1 \\ 1 & 2 & 3 & 4 \\ -4 & -3 & -2 & -1 \end{bmatrix}.$$

Since $R_4 = -R_2$, adding row 2 to row 4 produces a zero row, so

$$\det(A) = 0.$$

The adjoint method requires division by $\det(A)$, so $A$ has no inverse.
