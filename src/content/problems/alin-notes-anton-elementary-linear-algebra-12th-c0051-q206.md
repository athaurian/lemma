---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q206"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

In the text we defined a matrix $A$ to be symmetric if $A^T=A$. Analogously, a matrix $A$ is said to be skew-symmetric if $A^T=-A$. Exercises 41–45 are concerned with matrices of this type.

43. We showed in the text that the product of symmetric matrices is symmetric if and only if the matrices commute. Is the product of commuting skew-symmetric matrices skew-symmetric? Explain.

## Hint

Compute $(AB)^T$ for skew-symmetric $A$ and $B$, using $(AB)^T=B^TA^T$ and $A^T=-A$, then use commutativity.

## Solution

No. If $A$ and $B$ are skew-symmetric, then $A^T=-A$ and $B^T=-B$, so

$$(AB)^T=B^TA^T=(-B)(-A)=BA$$

If $A$ and $B$ commute, $BA=AB$, hence $(AB)^T=AB$ and $AB$ is symmetric. It is skew-symmetric only when $AB=0$, because the only matrix that is both symmetric and skew-symmetric is the zero matrix.

For example $A=B=\begin{bmatrix}0&1\\-1&0\end{bmatrix}$ are skew-symmetric and commute, and $AB=-I_2$, which is symmetric but not skew-symmetric.
