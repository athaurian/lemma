---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q48.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, express the matrix as a product of elementary matrices, and then describe the effect of multiplication by $A$ in terms of shears, compressions, expansions, and reflections.

$$A = \begin{bmatrix} 1 & -3 \\ 4 & 6 \end{bmatrix}$$

## Hint

Reduce $A$ with $R_2 - 4R_1$, then $R_2/18$, then $R_1 + 3R_2$.

## Solution

$$\begin{bmatrix} 1 & -3 \\ 4 & 6 \end{bmatrix} \xrightarrow{R_2 - 4R_1} \begin{bmatrix} 1 & -3 \\ 0 & 18 \end{bmatrix} \xrightarrow{\frac{1}{18}R_2} \begin{bmatrix} 1 & -3 \\ 0 & 1 \end{bmatrix} \xrightarrow{R_1 + 3R_2} \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

Thus, with $E_1 = \begin{bmatrix} 1 & 0 \\ -4 & 1 \end{bmatrix}$, $E_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1/18 \end{bmatrix}$, and $E_3 = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$,

$$A = E_1^{-1}E_2^{-1}E_3^{-1} = \begin{bmatrix} 1 & 0 \\ 4 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 18 \end{bmatrix}\begin{bmatrix} 1 & -3 \\ 0 & 1 \end{bmatrix}.$$

Reading right to left: shear in the $x$-direction by a factor $-3$, expand in the $y$-direction by a factor 18, then shear in the $y$-direction by a factor 4.
