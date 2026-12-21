---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q175"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q175.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–14, use the arrow technique of Figure 2.1.1 to evaluate the determinant.

$$\begin{vmatrix} a - 3 & 5 \\ -3 & a - 2 \end{vmatrix}$$

## Hint

For a $2 \times 2$ determinant the arrow technique is just the product along the main diagonal minus the product along the other diagonal.

## Solution

$$\begin{vmatrix} a - 3 & 5 \\ -3 & a - 2 \end{vmatrix} = (a - 3)(a - 2) - (5)(-3) = (a^{2} - 5a + 6) + 15 = a^{2} - 5a + 21.$$
