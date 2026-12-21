---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q44.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 9-10, determine whether the stated operators commute.

(a) A shear in the $y$-direction by a factor $\frac{1}{4}$ and a shear in the $y$-direction by a factor $\frac{3}{5}$.

(b) A shear in the $y$-direction by a factor $\frac{1}{4}$ and a shear in the $x$-direction by a factor $\frac{3}{5}$.

## Hint

Two shears along the same axis are upper (or lower) triangular with ones on the diagonal, so they commute. Different axes generally do not.

## Solution

(a) The matrices are $\begin{bmatrix} 1 & 0 \\ 1/4 & 1 \end{bmatrix}$ and $\begin{bmatrix} 1 & 0 \\ 3/5 & 1 \end{bmatrix}$. Both products equal $\begin{bmatrix} 1 & 0 \\ 17/20 & 1 \end{bmatrix}$, so the shears commute.

(b) The matrices are $\begin{bmatrix} 1 & 0 \\ 1/4 & 1 \end{bmatrix}$ and $\begin{bmatrix} 1 & 3/5 \\ 0 & 1 \end{bmatrix}$. In one order the product is $\begin{bmatrix} 1 & 3/5 \\ 1/4 & 23/20 \end{bmatrix}$ and in the other it is $\begin{bmatrix} 23/20 & 3/5 \\ 1/4 & 1 \end{bmatrix}$. These differ, so the shears do not commute.
