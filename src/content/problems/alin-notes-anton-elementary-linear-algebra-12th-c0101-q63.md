---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q63.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 110)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–6, let $T_A$ and $T_B$ be the operators whose standard matrices are given. Find the standard matrices for $T_B \circ T_A$ and $T_A \circ T_B$.
$$A = \begin{bmatrix} 6 & 3 & -1 \\ 2 & 0 & 1 \\ 4 & -3 & 6 \end{bmatrix},\qquad B = \begin{bmatrix} 4 & 0 & 4 \\ -1 & 5 & 2 \\ 2 & -3 & 8 \end{bmatrix}$$

## Hint

$T_B \circ T_A$ has standard matrix $BA$ and $T_A \circ T_B$ has standard matrix $AB$.

## Solution

$$BA = \begin{bmatrix} 40 & 0 & 20 \\ 12 & -9 & 18 \\ 38 & -18 & 43 \end{bmatrix},\qquad AB = \begin{bmatrix} 19 & 18 & 22 \\ 10 & -3 & 16 \\ 31 & -33 & 58 \end{bmatrix}.$$
