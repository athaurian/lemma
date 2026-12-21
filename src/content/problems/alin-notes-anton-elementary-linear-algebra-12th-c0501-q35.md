---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q35.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 518)"
rubric_files: []
has_diagram: false
---

## Problem

Use the method of Example 1 to find an equation for the image of the line $y = 4x$ under multiplication by the matrix

$$A = \begin{bmatrix} 5 & 2 \\ 2 & 1 \end{bmatrix}.$$

## Hint

Invert $A$, then substitute the resulting expressions for $x$ and $y$ into $y = 4x$.

## Solution

Since $\det(A) = 5 - 4 = 1$, $A^{-1} = \begin{bmatrix} 1 & -2 \\ -2 & 5 \end{bmatrix}$, so

$$x = x' - 2y', \quad y = -2x' + 5y'.$$

Substituting into $y = 4x$:

$$-2x' + 5y' = 4(x' - 2y') = 4x' - 8y' \implies 13y' = 6x' \implies y' = \frac{6}{13}x'.$$

The image is the line $y = \frac{6}{13}x$.
