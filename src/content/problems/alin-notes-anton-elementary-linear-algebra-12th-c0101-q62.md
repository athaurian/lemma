---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q62.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 110)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–6, let $T_A$ and $T_B$ be the operators whose standard matrices are given. Find the standard matrices for $T_B \circ T_A$ and $T_A \circ T_B$.
$$A = \begin{bmatrix} 1 & -2 \\ 4 & 1 \end{bmatrix},\qquad B = \begin{bmatrix} 2 & -3 \\ 5 & 0 \end{bmatrix}$$

## Hint

$T_B \circ T_A$ has standard matrix $BA$ and $T_A \circ T_B$ has standard matrix $AB$.

## Solution

$$BA = \begin{bmatrix} 2 & -3 \\ 5 & 0 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ 4 & 1 \end{bmatrix} = \begin{bmatrix} -10 & -7 \\ 5 & -10 \end{bmatrix},$$
$$AB = \begin{bmatrix} 1 & -2 \\ 4 & 1 \end{bmatrix}\begin{bmatrix} 2 & -3 \\ 5 & 0 \end{bmatrix} = \begin{bmatrix} -8 & -3 \\ 13 & -12 \end{bmatrix}.$$
