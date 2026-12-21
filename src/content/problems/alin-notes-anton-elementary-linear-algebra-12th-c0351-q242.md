---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q242"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 242
question_label: "6.4 Exercise T2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q242.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 399 / book p. 385)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use your technology utility to perform the computations and confirm the results obtained in Example 2.

## Hint

Example 2 solves the least squares problem for $A = \begin{bmatrix} 3 & 2 & -1 \\ 1 & -4 & 3 \\ 1 & 10 & -7 \end{bmatrix}$ and $b = (2,-2,1)$ by reducing the augmented matrix of the normal system.

## Solution

With a computer algebra system,

$$A^TA = \begin{bmatrix} 11 & 12 & -7 \\ 12 & 120 & -84 \\ -7 & -84 & 59 \end{bmatrix}, \quad A^Tb = \begin{bmatrix} 5 \\ 22 \\ -15 \end{bmatrix},$$

and the reduced row echelon form of the augmented matrix is

$$\begin{bmatrix} 1 & 0 & 1/7 & 2/7 \\ 0 & 1 & -5/7 & 13/84 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

Hence the least squares solutions are

$$x_1 = \tfrac27-\tfrac17t, \quad x_2 = \tfrac{13}{84}+\tfrac57t, \quad x_3 = t,$$

and the error vector is the constant $(5/6, -5/3, -5/6)$, with error $\tfrac{5\sqrt6}{6}$. This confirms Example 2.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q242.py` recomputes the normal system, its solution, and the error vector.
