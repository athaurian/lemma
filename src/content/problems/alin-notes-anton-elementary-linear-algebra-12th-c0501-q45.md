---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q45.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, express the matrix as a product of elementary matrices, and then describe the effect of multiplication by $A$ in terms of shears, compressions, expansions, and reflections.

$$A = \begin{bmatrix} 4 & 4 \\ 0 & -2 \end{bmatrix}$$

## Hint

Reduce $A$ to the identity, recording each elementary row operation, then invert the product.

## Solution

Reducing $A$ to $I$:

$$\begin{bmatrix} 4 & 4 \\ 0 & -2 \end{bmatrix} \xrightarrow{\frac{1}{4}R_1} \begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix} \xrightarrow{-\frac{1}{2}R_2} \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} \xrightarrow{R_1 - R_2} \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

Hence $E_3E_2E_1A = I$ with $E_1 = \begin{bmatrix} 1/4 & 0 \\ 0 & 1 \end{bmatrix}$, $E_2 = \begin{bmatrix} 1 & 0 \\ 0 & -1/2 \end{bmatrix}$, $E_3 = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$, and

$$A = E_1^{-1}E_2^{-1}E_3^{-1} = \begin{bmatrix} 4 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -2 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.$$

Reading right to left: shear in the $x$-direction by a factor 1, then expand in the $y$-direction by a factor 2 and reflect about the $x$-axis, then expand in the $x$-direction by a factor 4.
