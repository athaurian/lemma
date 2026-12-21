---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q36.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 518)"
rubric_files: []
has_diagram: false
---

## Problem

Use the method of Example 1 to find an equation for the image of the line $y = -4x + 3$ under multiplication by the matrix

$$A = \begin{bmatrix} 4 & -3 \\ 3 & -2 \end{bmatrix}.$$

## Hint

Invert $A$ and substitute the resulting expressions for $x$ and $y$ into the line equation.

## Solution

Since $\det(A) = -8 + 9 = 1$,

$$A^{-1} = \begin{bmatrix} -2 & 3 \\ -3 & 4 \end{bmatrix},$$

so $x = -2x' + 3y'$ and $y = -3x' + 4y'$. Substituting into $y = -4x + 3$:

$$-3x' + 4y' = -4(-2x' + 3y') + 3 = 8x' - 12y' + 3,$$

hence $16y' = 11x' + 3$, or

$$y' = \frac{11}{16}x' + \frac{3}{16}.$$
