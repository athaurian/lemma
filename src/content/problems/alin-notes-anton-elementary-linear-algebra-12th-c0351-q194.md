---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 194
question_label: "6.3 Exercise 44"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q194.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find an orthogonal basis for the column space of the matrix

$$A = \begin{bmatrix} 6 & 1 & -5 \\ 2 & 1 & 1 \\ -2 & -2 & 5 \\ 6 & 8 & -7 \end{bmatrix}.$$

## Hint

Apply the Gram–Schmidt process to the columns of $A$.

## Solution

The columns are $c_1 = (6,2,-2,6)$, $c_2 = (1,1,-2,8)$, $c_3 = (-5,1,5,-7)$, and they are linearly independent (rank 3). Gram–Schmidt gives

$$v_1 = (6,2,-2,6), \quad v_2 = \left(-\tfrac72,-\tfrac12,-\tfrac12,\tfrac72\right), \quad v_3 = \left(-\tfrac25,\tfrac{14}{5},\tfrac{14}{5},\tfrac25\right).$$

Rescaling to clear fractions, an orthogonal basis is

$$\{(6,2,-2,6),\ (-7,-1,-1,7),\ (-1,7,7,1)\}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q194.py` checks orthogonality, independence, and that the span equals the column space.
