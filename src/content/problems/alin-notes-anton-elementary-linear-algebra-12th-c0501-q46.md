---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q46.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, express the matrix as a product of elementary matrices, and then describe the effect of multiplication by $A$ in terms of shears, compressions, expansions, and reflections.

$$A = \begin{bmatrix} 1 & 4 \\ 2 & 9 \end{bmatrix}$$

## Hint

Use the row operations $R_2 - 2R_1$ and $R_1 - 4R_2$ to reach the identity.

## Solution

$$\begin{bmatrix} 1 & 4 \\ 2 & 9 \end{bmatrix} \xrightarrow{R_2 - 2R_1} \begin{bmatrix} 1 & 4 \\ 0 & 1 \end{bmatrix} \xrightarrow{R_1 - 4R_2} \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

With $E_1 = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$ and $E_2 = \begin{bmatrix} 1 & -4 \\ 0 & 1 \end{bmatrix}$,

$$A = E_1^{-1}E_2^{-1} = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 & 4 \\ 0 & 1 \end{bmatrix}.$$

Reading right to left: a shear in the $x$-direction by a factor 4, followed by a shear in the $y$-direction by a factor 2.
